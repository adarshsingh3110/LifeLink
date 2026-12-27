import "dotenv/config";
import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);
import { initSocket } from "./sockets/index.js";
import app from "./app.js";
import { connectDB } from "./config/db.js";

const PORT = process.env.PORT || 5000;

try {
  await connectDB();
  const server = app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  initSocket(server);
} catch (err) {
  console.error("Startup failed:", err.message);
  process.exit(1);
}