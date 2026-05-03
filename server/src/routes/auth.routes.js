import express from "express";
import { register, login,findUserByEmail } from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/find-user/:email", findUserByEmail);


export default router;