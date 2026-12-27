import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    hospital: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    group: { type: String, required: true, enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] },
    units: { type: Number, required: true, min: 1, max: 10 },
    urgency: { type: String, enum: ["Urgent", "Critical"], default: "Urgent" },
    status: { type: String, enum: ["Open", "Fulfilled", "Cancelled"], default: "Open" },
    responses: [
      {
        donor: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        distance: Number,
        status: { type: String, enum: ["Pending", "Accepted", "Declined"], default: "Pending" },
          donatedAt: Date,
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("BloodRequest", schema);