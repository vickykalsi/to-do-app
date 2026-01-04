import express from "express";
import router from "./routers/todoRoutes.js";

const app=express();

app.set("view engine","ejs");

app.use(express.urlencoded({extended:true}));
app.use(express.static("./public"));
app.use(router);

app.listen(3000,()=>{
  console.log("server is listening at port 3000");
})