require("./load-env");

const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const { HttpError } = require("./http-error");
const { sendLoginCode } = require("./sms");

const SCHEMA_PATH = path.join(__dirname, "..", "db", "aflatoon.pg.sql");

function now() {
  return new Date().toISOString();
}

function expiresAt() {
  return new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
}

function id(prefix) {
  return prefix + crypto.randomBytes(8).toString("hex");
}

function validPinHash(value) {
  return /^(?:[a-f0-9]{64}|fnv:[a-f0-9]{1,16})$/.test(String(value || ""));
}

function splitSql(script) {
  const statements = [];
  let current = "";
  let dollar = null;
  let i = 0;
  while (i < script.length) {
    if (!dollar && script.startsWith("--", i)) {
      const end = script.indexOf("\n", i);
      i = end === -1 ? script.length : end + 1;
      continue;
    }
    if (script[i] === "$") {
      const tag = script.slice(i).match(/^\$[A-Za-z0-9_]*\$/);
      if (tag) {
        if (!dollar) dollar = tag[0];
        else if (dollar === tag[0]) dollar = null;
        current += tag[0];
        i += tag[0].length;
        continue;
      }
    }
    if (!dollar && script[i] === ";") {
      const statement = current.trim();
      if (statement) statements.push(statement);
      current = "";
      i += 1;
      continue;
    }
    current += script[i];
    i += 1;
  }
  const tail = current.trim();
  if (tail) statements.push(tail);
  return statements;
}

function redact(error) {
  return String(error && error.message ? error.message : "Unknown database error").replace(
    /postgres(?:ql)?:\/\/\S+/gi,
    "postgresql://…"
  );
}

let pool;
let readyPromise = null;

async function connectOnce() {
  const connectionString = process.env.DATABASE_URL || "";
  if (!connectionString) {
    throw new Error("Maths Aflatoon needs DATABASE_URL for its Supabase database.");
  }
  if (/:6543(\/|$|\?)/.test(connectionString)) {
    throw new Error("Use the Supabase Session pooler on port 5432 for Maths Aflatoon.");
  }
  const { Pool } = require("pg");
  const nextPool = new Pool({
    connectionString: connectionString,
    ssl: /localhost|127\.0\.0\.1/i.test(connectionString) ? false : { rejectUnauthorized: false },
    max: 1,
    connectionTimeoutMillis: 10000,
    idleTimeoutMillis: 5000,
    allowExitOnIdle: true,
    application_name: "maths-aflatoon",
  });
  try {
    await nextPool.query("SELECT 1");
    if (!fs.existsSync(SCHEMA_PATH)) {
      throw new Error("Schema file missing at " + SCHEMA_PATH);
    }
    const statements = splitSql(fs.readFileSync(SCHEMA_PATH, "utf8"));
    for (const statement of statements) await nextPool.query(statement);
    pool = nextPool;
  } catch (err) {
    await nextPool.end().catch(() => {});
    throw new Error("Could not set up the Maths Aflatoon database. " + redact(err));
  }
}

function ready() {
  if (pool) return Promise.resolve();
  if (!readyPromise) {
    readyPromise = connectOnce().catch((err) => {
      readyPromise = null;
      throw err;
    });
  }
  return readyPromise;
}

async function query(sql, params) {
  await ready();
  return pool.query(sql, params || []);
}

async function one(sql, params) {
  const result = await query(sql, params);
  return result.rows[0] || null;
}

const OTP_TTL_MS = 5 * 60 * 1000;
const OTP_RESEND_MS = 60 * 1000;
const OTP_MAX_SENDS_PER_HOUR = 8;
const OTP_MAX_ATTEMPTS = 8;

function normalizeIndianPhone(input) {
  const digits = String(input || "").replace(/\D/g, "");
  if (digits.length === 10 && /^[6-9]/.test(digits)) return "91" + digits;
  if (digits.length === 12 && digits.startsWith("91") && /^91[6-9]/.test(digits)) return digits;
  if (digits.length === 11 && digits.startsWith("0")) {
    const rest = digits.slice(1);
    if (rest.length === 10 && /^[6-9]/.test(rest)) return "91" + rest;
  }
  throw new HttpError(400, "Enter a valid 10-digit Indian mobile number.");
}

function hashOtpCode(code) {
  return crypto.createHash("sha256").update("aflatoon-otp:" + String(code || "")).digest("hex");
}

function makeOtpCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function googleSubForPhone(phone) {
  return "phone:" + phone;
}

async function assertOtpSendAllowed(phone) {
  const stamp = now();
  const hourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const recent = await one(
    "SELECT sent_at FROM aflatoon.phone_otp_sends WHERE phone = $1 ORDER BY sent_at DESC LIMIT 1",
    [phone]
  );
  if (recent && recent.sent_at) {
    const ageMs = Date.now() - Date.parse(recent.sent_at);
    if (Number.isFinite(ageMs) && ageMs < OTP_RESEND_MS) {
      throw new HttpError(429, "Wait a moment before requesting another code.");
    }
  }
  const counted = await one(
    "SELECT COUNT(*)::int AS n FROM aflatoon.phone_otp_sends WHERE phone = $1 AND sent_at > $2",
    [phone, hourAgo]
  );
  if (counted && counted.n >= OTP_MAX_SENDS_PER_HOUR) {
    throw new HttpError(429, "Too many codes were sent to this number. Try again later.");
  }
  await query("INSERT INTO aflatoon.phone_otp_sends (id, phone, sent_at) VALUES ($1, $2, $3)", [id("os"), phone, stamp]);
}

async function issueSession(accountId) {
  const stamp = now();
  const token = crypto.randomBytes(24).toString("hex");
  await query(
    "INSERT INTO aflatoon.phone_sessions (token, account_id, created_at, expires_at) VALUES ($1, $2, $3, $4)",
    [token, accountId, stamp, expiresAt()]
  );
  return token;
}

async function loginPayload(accountId, profile) {
  const extras = await accountExtras(accountId);
  const token = await issueSession(accountId);
  return {
    token: token,
    email: profile.email || "",
    name: profile.name || "",
    phone: profile.phone || "",
    pinHash: extras.pinHash,
    progress: extras.progress,
  };
}

async function sendOtpFlow(rawPhone) {
  const phone = normalizeIndianPhone(rawPhone);
  await assertOtpSendAllowed(phone);
  const code = makeOtpCode();
  const stamp = now();
  const expires = new Date(Date.now() + OTP_TTL_MS).toISOString();
  await query(
    `INSERT INTO aflatoon.phone_otps (phone, code_hash, expires_at, attempts, sent_at)
     VALUES ($1, $2, $3, 0, $4)
     ON CONFLICT (phone) DO UPDATE
       SET code_hash = EXCLUDED.code_hash, expires_at = EXCLUDED.expires_at, attempts = 0, sent_at = EXCLUDED.sent_at`,
    [phone, hashOtpCode(code), expires, stamp]
  );
  await sendLoginCode(phone, code);
  return { ok: true };
}

async function verifyOtpAndLogin(rawPhone, rawCode) {
  const phone = normalizeIndianPhone(rawPhone);
  const code = String(rawCode || "").trim();
  if (!/^\d{6}$/.test(code)) throw new HttpError(400, "Enter the 6-digit code from your text message.");
  const row = await one(
    "SELECT code_hash, expires_at, attempts FROM aflatoon.phone_otps WHERE phone = $1",
    [phone]
  );
  if (!row) throw new HttpError(400, "No code is waiting for this number. Tap Send OTP first.");
  if (Date.parse(row.expires_at) <= Date.now()) {
    await query("DELETE FROM aflatoon.phone_otps WHERE phone = $1", [phone]);
    throw new HttpError(400, "That code has expired. Request a new OTP.");
  }
  if (row.attempts >= OTP_MAX_ATTEMPTS) {
    throw new HttpError(429, "Too many wrong tries. Request a new OTP.");
  }
  if (row.code_hash !== hashOtpCode(code)) {
    await query("UPDATE aflatoon.phone_otps SET attempts = attempts + 1 WHERE phone = $1", [phone]);
    throw new HttpError(400, "That code is not right. Check the text message and try again.");
  }
  await query("DELETE FROM aflatoon.phone_otps WHERE phone = $1", [phone]);
  const stamp = now();
  let account = await one("SELECT id, email, name, phone FROM aflatoon.accounts WHERE phone = $1", [phone]);
  let isNew = false;
  if (!account) {
    const accountId = id("ph");
    const sub = googleSubForPhone(phone);
    await query(
      "INSERT INTO aflatoon.accounts (id, google_sub, email, name, phone, created_at, updated_at) VALUES ($1, $2, $3, $4, $5, $6, $7)",
      [accountId, sub, "", "", phone, stamp, stamp]
    );
    account = { id: accountId, email: "", name: "", phone: phone };
    isNew = true;
  } else {
    await query("UPDATE aflatoon.accounts SET updated_at = $1 WHERE id = $2", [stamp, account.id]);
  }
  const payload = await loginPayload(account.id, account);
  return Object.assign(payload, { isNew: isNew });
}

async function loginWithGoogle(profile) {
  const sub = String(profile.sub || "").trim();
  const email = String(profile.email || "").trim().toLowerCase();
  const name = String(profile.name || "").trim().slice(0, 120);
  if (!sub || sub.length > 255 || !email.includes("@") || email.length > 320) {
    throw new HttpError(400, "Google did not return an account email.");
  }
  const stamp = now();
  let account = await one("SELECT id, phone FROM aflatoon.accounts WHERE google_sub = $1", [sub]);
  let isNew = false;
  if (!account) {
    const accountId = id("gg");
    await query(
      "INSERT INTO aflatoon.accounts (id, google_sub, email, name, created_at, updated_at) VALUES ($1, $2, $3, $4, $5, $6)",
      [accountId, sub, email, name, stamp, stamp]
    );
    account = { id: accountId, phone: "" };
    isNew = true;
  } else {
    await query(
      "UPDATE aflatoon.accounts SET email = $1, name = $2, updated_at = $3 WHERE id = $4",
      [email, name, stamp, account.id]
    );
  }
  const payload = await loginPayload(account.id, { email: email, name: name, phone: account.phone || "" });
  return Object.assign(payload, { isNew: isNew });
}

function safeProgress(payload) {
  try {
    const parsed = JSON.parse(payload);
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch (_err) {
    return null;
  }
}

async function accountExtras(accountId) {
  const pin = await one("SELECT pin_hash FROM aflatoon.focus_passcodes WHERE account_id = $1", [accountId]);
  const progress = await one("SELECT payload FROM aflatoon.course_progress WHERE account_id = $1", [accountId]);
  return {
    pinHash: pin && pin.pin_hash ? pin.pin_hash : "",
    progress: progress && progress.payload ? safeProgress(progress.payload) : null,
  };
}

async function accountFromToken(token) {
  if (!token) return null;
  const row = await one(
    `SELECT a.id, a.email, a.name, a.phone
     FROM aflatoon.phone_sessions s
     JOIN aflatoon.accounts a ON a.id = s.account_id
     WHERE s.token = $1 AND s.expires_at > $2`,
    [token, now()]
  );
  if (!row) return null;
  const extras = await accountExtras(row.id);
  return {
    id: row.id,
    email: row.email,
    name: row.name,
    phone: row.phone || "",
    pinHash: extras.pinHash,
    progress: extras.progress,
  };
}

async function deletePhoneSession(token) {
  if (!token) return;
  await query("DELETE FROM aflatoon.phone_sessions WHERE token = $1", [token]);
}

async function saveFocusPasscode(accountId, pinHash) {
  if (!validPinHash(pinHash)) throw new HttpError(400, "That focus code could not be saved.");
  await query(
    `INSERT INTO aflatoon.focus_passcodes (account_id, pin_hash, updated_at)
     VALUES ($1, $2, $3)
     ON CONFLICT (account_id) DO UPDATE SET pin_hash = EXCLUDED.pin_hash, updated_at = EXCLUDED.updated_at`,
    [accountId, pinHash, now()]
  );
}

function hashTempFocusCode(code) {
  return crypto.createHash("sha256").update("aflatoon-focus-temp:" + String(code || "")).digest("hex");
}

function makeTempFocusCode() {
  return String(Math.floor(1000 + Math.random() * 9000));
}

async function createFocusTempCode(accountId) {
  const recent = await one(
    "SELECT sent_at FROM aflatoon.focus_temp_codes WHERE account_id = $1",
    [accountId]
  );
  if (recent && recent.sent_at) {
    const ageMs = Date.now() - Date.parse(recent.sent_at);
    if (Number.isFinite(ageMs) && ageMs < 45000) {
      throw new HttpError(429, "A temporary code was just emailed. Wait a moment, then try again.");
    }
  }
  const code = makeTempFocusCode();
  const stamp = now();
  const expires = new Date(Date.now() + 10 * 60 * 1000).toISOString();
  await query(
    `INSERT INTO aflatoon.focus_temp_codes (account_id, code_hash, expires_at, sent_at)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (account_id) DO UPDATE
       SET code_hash = EXCLUDED.code_hash, expires_at = EXCLUDED.expires_at, sent_at = EXCLUDED.sent_at`,
    [accountId, hashTempFocusCode(code), expires, stamp]
  );
  return code;
}

async function consumeFocusTempCode(accountId, code) {
  const pin = String(code || "").trim();
  if (!/^\d{4}$/.test(pin)) throw new HttpError(400, "Enter the 4-digit code from your email.");
  const row = await one(
    "SELECT code_hash, expires_at FROM aflatoon.focus_temp_codes WHERE account_id = $1",
    [accountId]
  );
  if (!row) throw new HttpError(400, "No temporary code is waiting. Ask for a new email code.");
  if (Date.parse(row.expires_at) <= Date.now()) {
    await query("DELETE FROM aflatoon.focus_temp_codes WHERE account_id = $1", [accountId]);
    throw new HttpError(400, "That temporary code has expired. Ask for a new email code.");
  }
  if (row.code_hash !== hashTempFocusCode(pin)) {
    throw new HttpError(400, "That temporary code is not right.");
  }
  await query("DELETE FROM aflatoon.focus_temp_codes WHERE account_id = $1", [accountId]);
  return true;
}

async function saveCourseProgress(accountId, state) {
  if (!state || typeof state !== "object" || Array.isArray(state)) {
    throw new HttpError(400, "Course progress could not be saved.");
  }
  const payload = JSON.stringify(state);
  if (payload.length > 500000) throw new HttpError(413, "That progress update is too large.");
  await query(
    `INSERT INTO aflatoon.course_progress (account_id, payload, updated_at)
     VALUES ($1, $2, $3)
     ON CONFLICT (account_id) DO UPDATE SET payload = EXCLUDED.payload, updated_at = EXCLUDED.updated_at`,
    [accountId, payload, now()]
  );
}

function adminEmails() {
  const raw = process.env.ADMIN_EMAILS || "rupeshchandwani@gmail.com";
  return new Set(raw.split(",").map((item) => item.trim().toLowerCase()).filter(Boolean));
}

function isAdminEmail(email) {
  return adminEmails().has(String(email || "").trim().toLowerCase());
}

function clip(value, max) {
  return String(value || "").trim().slice(0, max);
}

function mapEvaluationEnquiry(row) {
  if (!row) return null;
  return {
    id: row.id,
    parentName: row.parent_name,
    phone: row.phone,
    email: row.email || "",
    childName: row.child_name || "",
    childGrade: row.child_grade,
    board: row.board,
    notes: row.notes || "",
    status: row.status || "new",
    createdAt: row.created_at,
  };
}

async function saveEvaluationEnquiry(details) {
  const board = clip(details.board, 20);
  if (board !== "CBSE" && board !== "IGCSE") throw new HttpError(400, "Select CBSE or IGCSE.");
  const parentName = clip(details.parentName, 120);
  const phoneDigits = String(details.phone || "").replace(/\D/g, "");
  const childName = clip(details.childName, 120);
  const childGrade = clip(details.childGrade, 40);
  const notes = clip(details.notes, 2000);
  const emailRaw = String(details.email || "").trim().toLowerCase();
  const email =
    emailRaw && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailRaw) ? emailRaw.slice(0, 120) : "";
  if (!parentName) throw new HttpError(400, "Enter the parent's name.");
  if (!childName) throw new HttpError(400, "Enter the child's name.");
  if (!childGrade) throw new HttpError(400, "Select the child's grade or year.");
  if (!/^[6-9]\d{9}$/.test(phoneDigits)) throw new HttpError(400, "Enter a valid 10-digit mobile number.");
  if (emailRaw && !email) throw new HttpError(400, "Enter a valid email address or leave it blank.");
  const enquiryId = id("enq_");
  const stamp = now();
  await query(
    `INSERT INTO aflatoon.evaluation_enquiries (
      id, parent_name, phone, email, child_name, child_grade, board, notes, status, created_at
    ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'new', $9)`,
    [enquiryId, parentName, phoneDigits, email, childName, childGrade, board, notes, stamp]
  );
  return mapEvaluationEnquiry(
    await one("SELECT * FROM aflatoon.evaluation_enquiries WHERE id = $1", [enquiryId])
  );
}

async function listEvaluationEnquiries() {
  const result = await query("SELECT * FROM aflatoon.evaluation_enquiries ORDER BY created_at DESC");
  const enquiries = result.rows.map(mapEvaluationEnquiry);
  const newCount = enquiries.filter((row) => row.status === "new").length;
  return { enquiries, newCount };
}

async function markEvaluationEnquirySeen(enquiryId) {
  const row = await one("SELECT id FROM aflatoon.evaluation_enquiries WHERE id = $1", [clip(enquiryId, 80)]);
  if (!row) throw new HttpError(404, "That enquiry was not found.");
  await query(
    "UPDATE aflatoon.evaluation_enquiries SET status = 'seen' WHERE id = $1 AND status = 'new'",
    [row.id]
  );
  return listEvaluationEnquiries();
}

async function markAllEvaluationEnquiriesSeen() {
  await query("UPDATE aflatoon.evaluation_enquiries SET status = 'seen' WHERE status = 'new'");
  return listEvaluationEnquiries();
}

async function requireAdminFromToken(token) {
  const account = await accountFromToken(token);
  if (!account || !account.email) throw new HttpError(401, "Please sign in first.");
  if (!isAdminEmail(account.email)) throw new HttpError(403, "Admin access only.");
  return account;
}

module.exports = {
  HttpError,
  ready,
  normalizeIndianPhone,
  loginWithGoogle,
  sendOtpFlow,
  verifyOtpAndLogin,
  accountFromToken,
  deletePhoneSession,
  saveFocusPasscode,
  createFocusTempCode,
  consumeFocusTempCode,
  saveCourseProgress,
  isAdminEmail,
  saveEvaluationEnquiry,
  listEvaluationEnquiries,
  markEvaluationEnquirySeen,
  markAllEvaluationEnquiriesSeen,
  requireAdminFromToken,
};
