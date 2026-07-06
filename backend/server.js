require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');

const projectsRouter = require('./routes/projects.routes');
const skillsRouter = require('./routes/skills.routes');
const contactRouter = require('./routes/contact.routes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// API routes
app.use('/api/projects', projectsRouter);
app.use('/api/skills', skillsRouter);
app.use('/api/contact', contactRouter);

app.get('/api/health', (req, res) => res.json({ ok: true }));

// Serve the plain HTML/CSS/JS frontend from the same server so the whole
// site runs with a single `npm start`.
const frontendDir = path.join(__dirname, '..', 'frontend');
app.use(express.static(frontendDir));
app.get(/^(?!\/api).*/, (req, res) => {
  res.sendFile(path.join(frontendDir, 'index.html'));
});

// Centralized error handler — keep last
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Portfolio server running at http://localhost:${PORT}`);
});
