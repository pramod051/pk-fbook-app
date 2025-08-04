import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const hash = await bcrypt.hash(password, 10);
    const user = new User({ username, email, password: hash });
    await user.save();
    res.status(201).json("User created");
  } catch (err) {
    res.status(500).json(err.message);
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json("User not found");
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json("Incorrect password");
    const token = jwt.sign({ id: user._id }, "secret", { expiresIn: "1d" });
    res.json({ token, user });
  } catch (err) {
    res.status(500).json(err.message);
  }
});

export default router;
