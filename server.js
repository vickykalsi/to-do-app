import express from "express";
import cookieParser from "cookie-parser";
import router from "./routers/todoRoutes.js";
import initDB from "./db/initDB.js";
import { authMiddleware } from "./middlewares/authMiddleware.js";

const app=express();

await initDB();

app.set("view engine","ejs");

app.use(cookieParser());
app.use(express.urlencoded({extended:true}));
app.use(express.static("./public"));
app.use("/auth",authMiddleware);
app.use(router);

app.listen(3000,()=>{
  console.log("server is listening at port 3000");
})