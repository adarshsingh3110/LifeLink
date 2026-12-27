import { useEffect, useState } from "react";
import api from "../../api/client.js";

export default function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    api.get("/requests/history").then(({ data }) => setHistory(data.history)).catch(console.error);
  }, []);

  return (
    <>
      <h2 className="mb-4 text-2xl font-bold">Donation History</h2>
      {history.length === 0 && <p className="text-gray-500">Abhi koi donation nahi hai</p>}
      <div className="space-y-3">
        {history.map((h) => (
          <div key={h.id} className="rounded-xl border border-gray-200 bg-white p-4">
            <p className="font-semibold">{h.hospital}</p>
            <p className="text-gray-500">
            {new Date(h.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })} • For an {h.group} patient
            </p>
          </div>
        ))}
      </div>
    </>
  );
}