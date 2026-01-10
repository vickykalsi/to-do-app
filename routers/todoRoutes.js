import express from "express";
import { loginPage,signupPage,backToLoginPage,displayToDoPage,insertToDoPage,todoPage,modifyToDoPage,deleteToDoPage,deleteAllPage,modifyPage,deletePage, authenticateUser,logoutPage } from "../controllers/todoControllers.js";
const router=express.Router();

router.get("/",loginPage);
router.get("/signup",signupPage);
router.post("/signup",backToLoginPage);
router.post("/login",authenticateUser);
router.get("/auth/todos",displayToDoPage);
router.get("/todo",todoPage);
router.post("/todo",insertToDoPage);
router.get("/modify-a-todo",modifyPage);
router.post("/modify-a-todo",modifyToDoPage);
router.get("/delete-a-todo",deletePage);
router.post("/delete-a-todo",deleteToDoPage);
router.get("/delete-all-todos",deleteAllPage);
router.get("/logout",logoutPage);

export default router;