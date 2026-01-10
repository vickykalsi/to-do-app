import pool from "./db.js";

async function initDB(){
  const query=`CREATE TABLE IF NOT EXISTS users(
    id serial PRIMARY KEY,
    username text UNIQUE NOT NULL,
    password_hash text UNIQUE NOT NULL,
    created_at timestamp DEFAULT NOW(),
    updated_at timestamp DEFAULT NOW()
  );
  
  CREATE TABLE IF NOT EXISTS todos(
    id serial PRIMARY KEY,
    user_id integer NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    todo text NOT NULL,
    created_at timestamp DEFAULT NOW(),
    updated_at timestamp DEFAULT NOW()
  );`
  try{
    await pool.query(query);
    console.log(`DB initialized`);
  }
  catch(err){
    console.log(`DB can't be started aborting...`);
    process.exit(1);
  }
}

export default initDB;