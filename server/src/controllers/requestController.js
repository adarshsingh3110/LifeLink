import BloodRequest from "../models/BloodRequest.js";
import Donor from "../models/Donor.js";
import { findDonors, isEligible } from "../services/matching.js";
import { notifyRequest } from "../sockets/index.js";

const notClosed = { $nin: ["Fulfilled", "Cancelled"] };

export async function createRequest(req, res) {
  if (!req.user.isVerified) return res.status(403).json({ message: "Hospital verified nahi hai" });

  const { group, units, urgency, lat, lng } = req.body || {};
  if (typeof lat !== "number" || typeof lng !== "number") {
    return res.status(400).json({ message: "Location required" });
  }

  const donors = await findDonors(group, lat, lng);
  const created = await BloodRequest.create({
    hospital: req.user._id,
    group, units, urgency,
    responses: donors.map((d) => ({ donor: d.user, distance: Math.round(d.distance / 100) / 10 })),
  });
  await notifyRequest(created._id);
  res.status(201).json({ matched: donors.length });
}

export async function hospitalRequests(req, res) {
  const requests = await BloodRequest.find({ hospital: req.user._id })
    .sort("-createdAt").populate("responses.donor", "name").lean();

  for (const r of requests) {
    for (const x of r.responses) {
      // phone sirf open request mein, Accept karne wale ka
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

export async function respond(req, res) {
  const { status } = req.body || {};
  if (!["Accepted", "Declined"].includes(status)) {
    return res.status(400).json({ message: "Invalid status" });
  }
  if (status === "Accepted") {
    const donor = await Donor.findOne({ user: req.user._id });
    if (!donor || !isEligible(donor)) {
      return res.status(409).json({ message: "Abhi aap donate karne ke liye eligible nahi ho" });
    }
  }
  const result = await BloodRequest.updateOne(
    { _id: req.params.id, status: notClosed, responses: { $elemMatch: { donor: req.user._id, status: "Pending" } } },
    { $set: { "responses.$.status": status } }
  );
  if (!result.modifiedCount) return res.status(404).json({ message: "Request not available" });
  await notifyRequest(req.params.id);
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
  await notifyRequest(req.params.id);
  res.json({ status });
}

export async function confirmDonation(req, res) {
  const { donorId } = req.body || {};
  const donor = await Donor.findOne({ user: donorId });
  if (!donor || !isEligible(donor)) {
    return res.status(409).json({ message: "Donor abhi eligible nahi hai" });
  }

  const now = new Date();
  const result = await BloodRequest.updateOne(
    {
      _id: req.params.id,
      hospital: req.user._id,
      status: { $ne: "Cancelled" },
      responses: { $elemMatch: { donor: donorId, status: "Accepted", donatedAt: null } },
    },
    { $set: { "responses.$.donatedAt": now } }
  );
  if (!result.modifiedCount) return res.status(404).json({ message: "Confirm nahi ho sakta" });

  donor.lastDonation = now;
  await donor.save();
  await notifyRequest(req.params.id);
  res.json({ donatedAt: now });
}

export async function donorHistory(req, res) {
  const list = await BloodRequest.find({
    responses: { $elemMatch: { donor: req.user._id, donatedAt: { $type: "date" } } },
  }).populate("hospital", "name");

  const history = list
    .map((r) => ({
      id: r._id,
      hospital: r.hospital?.name,
      group: r.group,
      date: r.responses.find((x) => x.donor.equals(req.user._id)).donatedAt,
    }))
    .sort((a, b) => b.date - a.date);
  res.json({ history });
}