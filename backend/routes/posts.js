import express from "express";
import Post from "../models/Post.js";
import User from "../models/User.js";
import jwt from "jsonwebtoken";

const router = express.Router();

const verify = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json("Access denied");
  try {
    const decoded = jwt.verify(token, "secret");
    req.userId = decoded.id;
    next();
  } catch {
    res.status(403).json("Invalid token");
  }
};

router.post("/", verify, async (req, res) => {
  try {
    const post = new Post({ ...req.body, author: req.userId });
    await post.save();
    res.status(201).json(post);
  } catch (err) {
    res.status(500).json(err.message);
  }
});

router.get("/feed", verify, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    const posts = await Post.find({ author: { $in: user.friends } })
      .populate("author", "username")
      .sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json(err.message);
  }
});

router.put("/like/:id", verify, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (post.likes.includes(req.userId)) {
      post.likes.pull(req.userId);
    } else {
      post.likes.push(req.userId);
    }
    await post.save();
    res.json(post);
  } catch (err) {
    res.status(500).json(err.message);
  }
});

router.post("/comment/:id", verify, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    post.comments.push({ user: req.userId, text: req.body.text });
    await post.save();
    res.json(post);
  } catch (err) {
    res.status(500).json(err.message);
  }
});

export default router;
