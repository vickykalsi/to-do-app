import { fileURLToPath } from "url";
import path from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const list=[];

export function loginPage(req,res){
  res.sendFile(path.join(__dirname,"../public","html","loginPage.html"));
}

export function signupPage(req,res){
  res.sendFile(path.join(__dirname,"../public","html","signupPage.html"));
}

export function todoListPage(req,res){
  res.render("./todo",{list});
}

export function backToLoginPage(req,res){
  res.redirect("/");
}

export function newItem(req,res){
  list.push(req.body.new);
  res.redirect("/todo");
}

export function seeListPage(req,res){
  res.redirect("/todo");
}