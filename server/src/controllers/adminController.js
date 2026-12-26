import User from "../models/User.js";

export async function listHospitals(req, res) {
  const hospitals = await User.find({ role: "hospital" }).sort("-createdAt");
  res.json({ hospitals });
}

export async function setVerified(req, res) {
  const { isVerified } = req.body || {};
  if (typeof isVerified !== "boolean") {
    return res.status(400).json({ message: "isVerified true ya false hona chahiye" });
  }

  const hospital = await User.findOneAndUpdate(
    { _id: req.params.id, role: "hospital" },
    { isVerified },
    { returnDocument: "after" }
  );
  if (!hospital) return res.status(404).json({ message: "Hospital not found" });
  res.json({ hospital });
}