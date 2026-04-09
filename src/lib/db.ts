import mysql from 'mysql2/promise';

/**
 * Creates a MySQL connection pool using credentials stored in environment variables.
 * This is recommended for Next.js API routes or Server Actions.
 */
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export default pool;
