import { login, signup, verifyOTP } from "../Controllers/auth.controller.js";
import express from "express";

const router = express.Router();

router.get("/test", (req, res) => {
  res.json({ message: "Auth route is working" });
});

router.post("/signup", signup)
router.post("/login", login)
router.post("/verifyOTP", verifyOTP)

export default router