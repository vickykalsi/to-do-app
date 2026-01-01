import express from "express";
import { loginPage,signupPage,todoListPage,backToLoginPage,newItem ,seeListPage} from "../controllers/todoControllers.js";

const app=express();
const router=express.Router();

router.get("/",loginPage);
router.post("/login",seeListPage);
router.get("/sign-up",signupPage);
router.post("/sign-up",backToLoginPage);
router.post("/todo",newItem);
router.get("/todo",todoListPage);

export default router;