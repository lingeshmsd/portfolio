const pool = require('../db/pool');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function createMessage(req, res, next) {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'name, email, and message are all required' });
  }
  if (!EMAIL_RE.test(email)) {
    return res.status(400).json({ error: 'Please provide a valid email address' });
  }
  if (message.length > 5000) {
    return res.status(400).json({ error: 'Message is too long (max 5000 characters)' });
  }

  try {
    const { rows } = await pool.query(
      `INSERT INTO messages (name, email, message) VALUES ($1, $2, $3) RETURNING id, created_at`,
      [name.trim(), email.trim(), message.trim()]
    );
    res.status(201).json({ ok: true, id: rows[0].id, created_at: rows[0].created_at });
  } catch (err) {
    next(err);
  }
}

// Lets the site owner read submitted messages, e.g. via curl with the admin key.
async function getAllMessages(req, res, next) {
  try {
    const { rows } = await pool.query(`SELECT * FROM messages ORDER BY created_at DESC`);
    res.json(rows);
  } catch (err) {
    next(err);
  }
}

module.exports = { createMessage, getAllMessages };
