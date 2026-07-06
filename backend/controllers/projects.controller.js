const pool = require('../db/pool');

const REQUIRED_FIELDS = ['catalog_no', 'title', 'description'];

function validateProjectBody(body) {
  const missing = REQUIRED_FIELDS.filter((field) => !body[field]);
  if (missing.length) {
    return `Missing required field(s): ${missing.join(', ')}`;
  }
  return validateProjectFieldTypes(body);
}

// Type/shape checks only, for fields that are actually present. Used on both
// full creation (after the required-field check above) and partial updates,
// where a field simply being absent is not an error.
function validateProjectFieldTypes(body) {
  if (body.tech_stack !== undefined && !Array.isArray(body.tech_stack)) {
    return 'tech_stack must be an array of strings';
  }
  if (body.status !== undefined && !['completed', 'in-progress'].includes(body.status)) {
    return "status must be 'completed' or 'in-progress'";
  }
  return null;
}

async function getAllProjects(req, res, next) {
  try {
    const { rows } = await pool.query(
      `SELECT * FROM projects ORDER BY featured DESC, sort_order ASC, id ASC`
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
}

async function getProjectById(req, res, next) {
  try {
    const { rows } = await pool.query(`SELECT * FROM projects WHERE id = $1`, [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Project not found' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
}

async function createProject(req, res, next) {
  const error = validateProjectBody(req.body);
  if (error) return res.status(400).json({ error });

  const {
    catalog_no, title, subtitle = null, description,
    tech_stack = [], role = null, status = 'completed',
    year_completed = null, github_url = null, live_url = null,
    image_url = null, featured = false, sort_order = 0,
  } = req.body;

  try {
    const { rows } = await pool.query(
      `INSERT INTO projects
        (catalog_no, title, subtitle, description, tech_stack, role, status,
         year_completed, github_url, live_url, image_url, featured, sort_order)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
       RETURNING *`,
      [catalog_no, title, subtitle, description, tech_stack, role, status,
        year_completed, github_url, live_url, image_url, featured, sort_order]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ error: `catalog_no '${catalog_no}' is already in use` });
    }
    next(err);
  }
}

async function updateProject(req, res, next) {
  const error = validateProjectFieldTypes(req.body);
  if (error) return res.status(400).json({ error });

  const fields = [
    'catalog_no', 'title', 'subtitle', 'description', 'tech_stack', 'role',
    'status', 'year_completed', 'github_url', 'live_url', 'image_url',
    'featured', 'sort_order',
  ];
  const updates = fields.filter((f) => req.body[f] !== undefined);
  if (!updates.length) return res.status(400).json({ error: 'No updatable fields provided' });

  const setClause = updates.map((f, i) => `${f} = $${i + 1}`).join(', ');
  const values = updates.map((f) => req.body[f]);
  values.push(req.params.id);

  try {
    const { rows } = await pool.query(
      `UPDATE projects SET ${setClause} WHERE id = $${values.length} RETURNING *`,
      values
    );
    if (!rows.length) return res.status(404).json({ error: 'Project not found' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
}

async function deleteProject(req, res, next) {
  try {
    const { rows } = await pool.query(`DELETE FROM projects WHERE id = $1 RETURNING id`, [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Project not found' });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

module.exports = { getAllProjects, getProjectById, createProject, updateProject, deleteProject };
