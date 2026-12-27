import { Router } from "express";
import mongoose from "mongoose";
import rateLimit from "express-rate-limit";

const Message = mongoose.model("Message", new mongoose.Schema({
  name: { type: String, required: true, maxlength: 80 },
  email: { type: String, required: true, maxlength: 120 },
  message: { type: String, required: true, maxlength: 2000 },
}, { timestamps: true }));

const router = Router();
router.post("/", rateLimit({ windowMs: 15 * 60 * 1000, limit: 5 }), async (req, res) => {
  const { name, email, message } = req.body || {};
  await Message.create({ name, email, message });
  res.status(201).json({ ok: true });
});

export default router;