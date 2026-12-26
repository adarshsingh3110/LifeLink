import mongoose from "mongoose";

const donorSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    group: { type: String, required: true, enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] },
    gender: { type: String, required: true, enum: ["Male", "Female"] },
    age: { type: Number, required: true, min: 18, max: 65 },
    weight: { type: Number, required: true, min: 45 },
    phone: { type: String, required: true, match: /^[6-9]\d{9}$/ },
    lastDonation: { type: Date, default: null },
    location: {
      type: { type: String, enum: ["Point"], default: "Point" },
      coordinates: { type: [Number], required: true }, // [longitude, latitude]
    },
  },
  { timestamps: true }
);

donorSchema.index({ location: "2dsphere" }); // nearby search ke liye

export default mongoose.model("Donor", donorSchema);