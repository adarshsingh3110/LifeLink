import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false },
    role: { type: String, enum: ["donor", "hospital", "admin"], default: "donor" },
    isVerified: { type: Boolean, default: false },
    phone: { type: String, match: /^[6-9]\d{9}$/ },
    city: { type: String, trim: true, maxlength: 80 },
    bloodGroup: { type: String, enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);