import { useEffect } from "react";
import { io } from "socket.io-client";

const URL = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/api$/, "");

export default function useLiveRefresh(load) {
  useEffect(() => {
    load();
    const socket = io(URL, { auth: { token: localStorage.getItem("token") } });
    socket.on("connect", () => {
      console.log("Socket connected");
      load();
    });
    socket.on("connect_error", (err) => console.log("Socket error:", err.message));
    socket.on("requests:changed", () => {
      console.log("Signal mila");
      load();
    });
    return () => socket.disconnect();
  }, []);
}