// Protects create/update/delete routes. The site owner sends the key in the
// `x-api-key` header (e.g. from a personal admin tool or curl); visitors
// browsing the public site never need it since GET routes stay open.
function requireApiKey(req, res, next) {
  const provided = req.get('x-api-key');
  const expected = process.env.ADMIN_API_KEY;

  if (!expected) {
    console.warn('ADMIN_API_KEY is not set — refusing write request for safety.');
    return res.status(500).json({ error: 'Server is not configured for write access.' });
  }

  if (!provided || provided !== expected) {
    return res.status(401).json({ error: 'Missing or invalid API key.' });
  }

  next();
}

module.exports = requireApiKey;
