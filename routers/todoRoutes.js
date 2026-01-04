import express from "express";
import { loginPage,signupPage,backToLoginPage,displayToDoPage } from "../controllers/todoControllers.js";
const router=express.Router();

router.get("/",loginPage);
router.get("/signup",signupPage);
router.post("/signup",backToLoginPage);
router.post("/login",displayToDoPage);
router.get("/todo",displayToDoPage);
router.post("/todo",displayToDoPage);

export default router;