const pool = require('../db/pool');

async function getAllSkills(req, res, next) {
  try {
    const { rows } = await pool.query(
      `SELECT * FROM skills ORDER BY category ASC, sort_order ASC, id ASC`
    );

    const grouped = rows.reduce((acc, skill) => {
      if (!acc[skill.category]) acc[skill.category] = [];
      acc[skill.category].push(skill);
      return acc;
    }, {});

    res.json(grouped);
  } catch (err) {
    next(err);
  }
}

module.exports = { getAllSkills };
