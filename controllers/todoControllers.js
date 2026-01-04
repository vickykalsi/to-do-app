import pool from "../db.js";
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from "bcryptjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const list=[];
let username;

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
      const salt = await bcrypt.genSalt(10);
      const hash = await bcrypt.hash(req.body.password, salt);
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
        username=req.body.username;
        res.render("./todo",{list,username});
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

export async function insertToDoPage(req,res){
  try{
    const response1=await pool.query(`select id from users where username=$1`,[req.body.username]);
    const response2=await pool.query(`insert into todos (user_id,todo) values ($1,$2) returning todo`,[response1.rows[0].id,req.body.new]);
    res.redirect("/todo");
    list.push(response2.rows[0].todo);
    username=req.body.username;
  }
  catch(err){
    console.error(err);
  }
}

export async function todoPage(req,res){
  res.render("./todo",{list,username});
}
