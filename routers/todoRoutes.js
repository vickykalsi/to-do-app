import express from "express";
import { loginPage,signupPage,backToLoginPage,displayToDoPage,insertToDoPage,todoPage } from "../controllers/todoControllers.js";
const router=express.Router();

router.get("/",loginPage);
router.get("/signup",signupPage);
router.post("/signup",backToLoginPage);
router.post("/login",displayToDoPage);
router.get("/todo",todoPage);
router.post("/todo",insertToDoPage);

export default router;