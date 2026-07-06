const { Pool } = require('pg');

// pg reads PGHOST/PGPORT/PGUSER/PGPASSWORD/PGDATABASE from process.env automatically,
// so as long as .env has been loaded (see server.js) this needs no explicit config.
const pool = new Pool();

pool.on('error', (err) => {
  console.error('Unexpected error on idle PostgreSQL client', err);
});

module.exports = pool;
