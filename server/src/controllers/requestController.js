import BloodRequest from "../models/BloodRequest.js";
import Donor from "../models/Donor.js";
import { findDonors } from "../services/matching.js";

export async function createRequest(req, res) {
  if (!req.user.isVerified) return res.status(403).json({ message: "Hospital verified nahi hai" });

  const { group, units, urgency, lat, lng } = req.body || {};
  if (typeof lat !== "number" || typeof lng !== "number") {
    return res.status(400).json({ message: "Location required" });
  }

  const donors = await findDonors(group, lat, lng);
  await BloodRequest.create({
    hospital: req.user._id,
    group, units, urgency,
    responses: donors.map((d) => ({ donor: d.user, distance: Math.round(d.distance / 100) / 10 })),
  });
  res.status(201).json({ matched: donors.length });
}

export async function hospitalRequests(req, res) {
  const requests = await BloodRequest.find({ hospital: req.user._id })
    .sort("-createdAt").populate("responses.donor", "name").lean();

  for (const r of requests) {
    for (const x of r.responses) {
      // phone sirf Accept karne wale ka
    if ((!r.status || r.status === "Open") && x.status === "Accepted") {
        x.phone = (await Donor.findOne({ user: x.donor?._id }))?.phone;
      }
    }
  }
  res.json({ requests });
}

export async function donorRequests(req, res) {
  const list = await BloodRequest.find({ "responses.donor": req.user._id })
    .sort("-createdAt").populate("hospital", "name");

  res.json({
    requests: list.map((r) => {
      const mine = r.responses.find((x) => x.donor.equals(req.user._id));
      return {
        id: r._id, hospital: r.hospital?.name, group: r.group, units: r.units,
        urgency: r.urgency, distance: mine.distance, status: mine.status,
        requestStatus: r.status,
      };
    }),
  });
}

const notClosed = { $nin: ["Fulfilled", "Cancelled"] };

export async function respond(req, res) {
  const { status } = req.body || {};
  if (!["Accepted", "Declined"].includes(status)) {
    return res.status(400).json({ message: "Invalid status" });
  }
  const result = await BloodRequest.updateOne(
    { _id: req.params.id, status: notClosed, responses: { $elemMatch: { donor: req.user._id, status: "Pending" } } },
    { $set: { "responses.$.status": status } }
  );
  if (!result.modifiedCount) return res.status(404).json({ message: "Request not available" });
  res.json({ status });
}

export async function closeRequest(req, res) {
  const { status } = req.body || {};
  if (!["Fulfilled", "Cancelled"].includes(status)) {
    return res.status(400).json({ message: "Invalid status" });
  }
  const result = await BloodRequest.updateOne(
    { _id: req.params.id, hospital: req.user._id, status: notClosed }, // sirf apni request
    { status }
  );
  if (!result.modifiedCount) return res.status(404).json({ message: "Request not available" });
  res.json({ status });
}