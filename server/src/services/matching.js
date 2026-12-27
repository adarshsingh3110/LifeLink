import Donor from "../models/Donor.js";

// patient ka group: kin donors se blood le sakta hai
const compatible = {
  "O-": ["O-"],
  "O+": ["O-", "O+"],
  "A-": ["O-", "A-"],
  "A+": ["O-", "O+", "A-", "A+"],
  "B-": ["O-", "B-"],
  "B+": ["O-", "O+", "B-", "B+"],
  "AB-": ["O-", "A-", "B-", "AB-"],
  "AB+": ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"],
};

const daysAgo = (days) => new Date(Date.now() - days * 86400000);

export function findDonors(group, lat, lng) {
  return Donor.aggregate([
    {
      $geoNear: {
        near: { type: "Point", coordinates: [lng, lat] },
        distanceField: "distance",
        maxDistance: 25000,
        spherical: true,
        query: {
          group: { $in: compatible[group] || [] },
          $or: [
            { lastDonation: null },
            { gender: "Male", lastDonation: { $lte: daysAgo(90) } },
            { gender: "Female", lastDonation: { $lte: daysAgo(120) } },
          ],
        },
      },
    },
    { $limit: 50 },
  ]);
}
export const isEligible = (donor) =>
  !donor.lastDonation || donor.lastDonation <= daysAgo(donor.gender === "Male" ? 90 : 120);