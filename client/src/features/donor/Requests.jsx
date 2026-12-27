import { useEffect, useState } from "react";
import api from "../../api/client.js";

export default function Requests() {
  const [requests, setRequests] = useState([]);

  const load = () => api.get("/requests/donor").then(({ data }) => setRequests(data.requests)).catch(console.error);

  useEffect(() => {
    load();
    const timer = setInterval(load, 5000);
    return () => clearInterval(timer);
  }, []);

  const respond = async (id, status) => {
    try {
      await api.patch(`/requests/${id}/respond`, { status });
      load();
    } catch {
      alert("Response save nahi hua");
    }
  };

  return (
    <>
      <h2 className="mb-4 text-2xl font-bold">Incoming Requests</h2>
      {requests.length === 0 && <p className="text-gray-500">Abhi koi request nahi hai</p>}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {requests.map((r) => (
          <div key={r.id} className="rounded-2xl border border-gray-200 bg-white p-5">
            <p className="text-3xl font-bold text-red-600">{r.group}</p>
            <h3 className="mt-2 font-semibold">{r.hospital}</h3>
            <p className="text-gray-500">{r.units} unit(s) • {r.distance} km • {r.urgency}</p>
            {r.requestStatus !== "Open" ? (
  <p className="mt-4 text-center text-gray-500">Request {r.requestStatus}</p>
) : r.status !== "Pending" ? (
              <p className="mt-4 text-center font-semibold">{r.status}</p>
            ) : (
              <div className="mt-4 grid grid-cols-2 gap-2">
                <button onClick={() => respond(r.id, "Accepted")} className="rounded-lg bg-red-600 p-3 text-white">Accept</button>
                <button onClick={() => respond(r.id, "Declined")} className="rounded-lg border border-gray-300 p-3">Decline</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
}