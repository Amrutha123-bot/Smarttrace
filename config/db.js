
//let's replace the above with a more robust solution using PostgreSQL and connection pooling

const { Pool } = require('pg')

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
})

pool.on('error', (err) => {
  console.error('Database connection error:', err)
})

module.exports = {
  query: (text, params) => pool.query(text, params),
  pool
}