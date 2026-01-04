import pool from "../db.js";
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from "bcryptjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
let username,list=[];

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
    username=req.body.username;
    list=[];
    const response1=await pool.query(`select id,password_hash from users where username=$1`,[username]);
    if(response1.rows.length===0){
      res.redirect("/signup");
    }
    else{
      if(await bcrypt.compare(req.body.password, response1.rows[0].password_hash)){
        const response2=await pool.query(`select todo from todos where user_id=$1`,[response1.rows[0].id]);
        response2.rows.forEach(row=>{
          list.push(row.todo);
        })
        res.render("./todo",{list,username});
      }
      else{
        res.redirect("/");
      }
    }
  }
  catch(err){
    console.error(err);
  }
}

export async function insertToDoPage(req,res){
  try{
    const response1=await pool.query(`select id from users where username=$1`,[username]);
    const response2=await pool.query(`insert into todos (user_id,todo) values ($1,$2) returning todo`,[response1.rows[0].id,req.body.new]);
    res.redirect("/todo");
    list.push(response2.rows[0].todo);
  }
  catch(err){
    console.error(err);
  }
}

export async function todoPage(req,res){
  res.render("./todo",{list,username});
}

export async function modifyToDoPage(req,res){
  try{
    const response1=await pool.query(`select id from users where username=$1`,[username]);
    const response2=await pool.query(`select todo from todos where todo=$1 AND user_id=$2`,[req.body.oldTodo,response1.rows[0].id]);
    if(response2.rows.length===0){
      res.redirect("/todo");
    }
    else{
      await pool.query(`update todos set todo=$1 , updated_at=NOW() where todo=$2 AND user_id=$3`,[req.body.newTodo,req.body.oldTodo,response1.rows[0].id]);
      for(let i=0;i<list.length;i++){
        if(list[i]===req.body.oldTodo){
          list[i]=req.body.newTodo;
          break;
        }
      }
      res.redirect("/todo");
    }
  }
  catch(err){
    console.error(err);
  }
}

export async function deleteToDoPage(req,res){
  try{
    const response1=await pool.query(`select id from users where username=$1`,[username]);
    const response2=await pool.query(`select todo from todos where todo=$1 AND user_id=$2`,[req.body.todo,response1.rows[0].id]);
    if(response1.rows.length===0){
      res.redirect("/todo");
    }
    else{
      await pool.query("delete from todos where user_id=$1 and todo=$2",[response1.rows[0].id,req.body.todo]);
      let index;
      for(let i=0;i<list.length;i++){
        if(list[i]===req.body.todo)
          index=i;
      }
      list.splice(index,1);
      res.redirect("/todo");
    }
  }
  catch(err){
    console.error(err);
  }
}

export async function deleteAllPage(req,res){
  try{
    const response1=await pool.query(`select id from users where username=$1`,[username]);
    const response2=await pool.query(`select todo from todos where user_id=$1`,[response1.rows[0].id]);
    if(response2.rows.length===0){
      res.redirect("/todo");
    }
    else{
      await pool.query(`delete from todos where user_id=$1`,[response1.rows[0].id]);
      list=[];
      res.redirect("/todo");
    }
  }
  catch(err){
    console.error(err);
  }
}

export function modifyPage(req,res){
  res.sendFile(path.join(__dirname,"../public","html","modify.html"));
}

export function deletePage(req,res){
  res.sendFile(path.join(__dirname,"../public","html","delete.html"));
}
