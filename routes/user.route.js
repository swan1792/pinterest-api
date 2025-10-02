import express from "express";
import { user } from "../controllers/user.controller.js";
import User from "../models/user.model.js";
import bcrypt from "bcrypt";

const router = express.Router();

router.post("/create", async (req, res) => {
  try {
    const { displayName, username, email, password } = req.body;

    // Validate input
    if (!password) {
      return res.status(400).json({ error: "Password is required" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save new user
    const newUser = await User.create({
      displayName,
      username,
      email,
      password: hashedPassword, // store hashed password in "password" field
    });

    res.status(201).json({ message: "User created", user: newUser });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/test", user);

export default router;
