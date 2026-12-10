const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5433,
  user: process.env.DB_USER || 'alcera',
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'alcera',
});

module.exports = pool;