const {Pool} = require('pg');

const dbString = process.env.LOCAL_DB_CONNECT_STRING;


const pool = new Pool({
  connectionString: dbString,
  ssl: { rejectUnauthorized: false },
});

 
const query = (text, params) => {
  return pool.query(text, params)
}

module.exports = {query}