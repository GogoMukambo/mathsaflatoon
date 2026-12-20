const {
  handleAdminEvaluationEnquiriesGet,
  handleAdminEvaluationEnquiriesMarkSeenPost,
} = require("../../server/aflatoon-vercel");

module.exports = async (req, res) => {
  const path = String(req.url || "").split("?")[0];
  if (req.method === "GET") {
    await handleAdminEvaluationEnquiriesGet(req, res);
    return;
  }
  if (req.method === "POST" && path.endsWith("/mark-seen")) {
    await handleAdminEvaluationEnquiriesMarkSeenPost(req, res);
    return;
  }
  res.statusCode = 405;
  res.setHeader("Allow", "GET, POST");
  res.end(JSON.stringify({ error: "Method not allowed." }));
};