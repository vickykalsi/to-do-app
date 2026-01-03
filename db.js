import { Pool } from "pg";
import dotenv from "dotenv";
dotenv.config();

const pool=new Pool({
  user:"postgres",
  database:"todo",
  password:process.env.DB_PASSWORD,
  host:"localhost",
  port:5432,
});

export default pool;