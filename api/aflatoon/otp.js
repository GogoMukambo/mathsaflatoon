const { handleOtpSendPost, handleOtpVerifyPost } = require("../../server/aflatoon-vercel");

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.statusCode = 405;
    res.setHeader("Allow", "POST");
    res.end(JSON.stringify({ error: "Method not allowed." }));
    return;
  }
  const path = String(req.url || "").split("?")[0];
  if (path.endsWith("/verify")) {
    await handleOtpVerifyPost(req, res);
    return;
  }
  await handleOtpSendPost(req, res);
};