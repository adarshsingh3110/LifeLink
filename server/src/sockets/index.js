import { Server } from "socket.io";
import jwt from "jsonwebtoken";
import BloodRequest from "../models/BloodRequest.js";

let io;

export function initSocket(server) {
  io = new Server(server, { cors: { origin: process.env.CLIENT_URL } });

  io.use((socket, next) => {
    try {
      socket.userId = jwt.verify(socket.handshake.auth.token, process.env.JWT_SECRET).id;
      next();
    } catch {
      next(new Error("Unauthorized"));
    }
  });

  io.on("connection", (socket) => {
    socket.join(socket.userId); // har user ka apna room
    console.log("Socket joined:", socket.userId);
  });
}

export async function notifyRequest(requestId) {
  try {
    const r = await BloodRequest.findById(requestId);
    if (!r) return;
    const rooms = [r.hospital, ...r.responses.map((x) => x.donor)].map(String);
    console.log("Notify:", rooms);
    io.to(rooms).emit("requests:changed");
  } catch (err) {
    console.error("Notify failed:", err.message);
  }
}