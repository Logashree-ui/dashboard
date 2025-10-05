import express from "express";
import { loginPage, loginUser, logoutUser } from "../controllers/authController.js";

const router = express.Router();

router.get("/login", loginPage);
router.post("/login", loginUser);
router.get("/logout", logoutUser);

export default router;