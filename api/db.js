const {Pool} = require('pg');

const pool = new Pool({
  connectionString: "postgres://postgres:123@localhost:5432/usuarios"
});

pool.query(`CREATE TABLE IF NOT EXISTS users(
id SERIAL PRIMARY KEY,
name VARCHAR(30),
email VARCHAR(30)
)`)

module.exports = pool;
