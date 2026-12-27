import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

function sendToken(res, status, user) {
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
  res.status(status).json({ token, user: { id: user._id, name: user.name, role: user.role, isVerified: user.isVerified } });
}

export async function register(req, res) {
  const { name, email, password, role, phone, city, bloodGroup } = req.body || {};
  if (typeof name !== "string" || !name.trim() ||
      typeof email !== "string" || !/^\S+@\S+\.\S+$/.test(email.trim()) ||
      typeof password !== "string" || password.length < 8 || password.length > 72) {
    return res.status(400).json({ message: "Enter a name, valid email and 8-72 character password" });
  }
  const user = await User.create({
    name, email, phone, city,
    bloodGroup: bloodGroup || undefined,
    password: await bcrypt.hash(password, 12),
    role: role === "hospital" ? "hospital" : "donor",
  });
  sendToken(res, 201, user);
}

export async function login(req, res) {
  const { email, password } = req.body || {};
  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({ message: "Email and password required" });
  }
  const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: "Invalid email or password" });
  }
  sendToken(res, 200, user);
}