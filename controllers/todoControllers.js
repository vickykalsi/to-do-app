import pool from "../db.js";
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from "bcryptjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const list=[];

export function loginPage(req,res){
  res.sendFile(path.join(__dirname,"../public","html","loginPage.html"));
}

export function signupPage(req,res){
  res.sendFile(path.join(__dirname,"../public","html","signupPage.html"));
}

export async function backToLoginPage(req,res){
  try{
    const response1=await pool.query(`select username from users where username=$1`,[req.body.username]);
    if(response1.rows.length===0){
      const hash = bcrypt.hashSync(req.body.password, 10);
      await pool.query(`insert into users(username,password_hash) values($1,$2)`,[req.body.username,hash]);
      res.redirect("/");
    }
    else{
      res.redirect("/signup");
    }
  }
  catch(err){
    console.error(err);
  }
}

export async function displayToDoPage(req,res){
  try{
    const response1=await pool.query(`select id,password_hash from users where username=$1`,[req.body.username]);
    if(response1.rows.length===0){
      res.redirect("/signup");
    }
    else{
      if(await bcrypt.compare(req.body.password, response1.rows[0].password_hash)){
        const response2=await pool.query(`select todo from todos where user_id=$1`,[response1.rows[0].id]);
        response2.rows.forEach(row=>{
          list.push(row.todo);
        })
        res.render("./todo",{list});
      }
      else{
        res.redirect("/login");
      }
    }
  }
  catch(err){
    console.error(err);
  }
}
