import Donor from "../models/Donor.js";

export async function getProfile(req, res) {
  res.json({ profile: await Donor.findOne({ user: req.user._id }) });
}

export async function saveProfile(req, res) {
  const { group, gender, age, weight, phone, lastDonation, lat, lng } = req.body || {};

  if (typeof lat !== "number" || typeof lng !== "number" || Math.abs(lat) > 90 || Math.abs(lng) > 180) {
    return res.status(400).json({ message: "Location required" });
  }
  if (lastDonation && new Date(lastDonation) > new Date()) {
    return res.status(400).json({ message: "Donation date future mein nahi ho sakti" });
  }

  const profile = await Donor.findOneAndUpdate(
    { user: req.user._id }, // user sirf apni profile badal sakta hai
    {
      group, gender, age, weight, phone,
      lastDonation: lastDonation || null,
      location: { type: "Point", coordinates: [lng, lat] },
    },
    { upsert: true, returnDocument: "after", runValidators: true }
  );
  res.json({ profile });
}