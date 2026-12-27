import { useState } from "react";
import api from "../../api/client.js";
import useLiveRefresh from "../../hooks/useLiveRefresh.js";

const Group = ({ value, muted }) => (
  <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg text-lg font-semibold ${
    muted ? "bg-slate-100 text-slate-500" : "bg-red-50 text-maroon"
  }`}>
    {value}
  </span>
);

export default function Requests() {
  const [requests, setRequests] = useState([]);

  const load = () =>
    api.get("/requests/donor").then(({ data }) => setRequests(data.requests)).catch(console.error);

  useLiveRefresh(load);

  const respond = async (id, status) => {
    try {
      await api.patch(`/requests/${id}/respond`, { status });
      load();
    } catch (err) {
      alert(err.response?.data?.message || "Response save nahi hua");
    }
  };

  const isOpen = (r) => !r.requestStatus || r.requestStatus === "Open";
  const active = requests.filter(isOpen);
  const past = requests.filter((r) => !isOpen(r));

  return (
    <div className="mx-auto max-w-4xl">
      <h2 className="text-2xl font-semibold">Blood requests</h2>
      <p className="mt-1 text-slate-500">{active.length} active near you</p>

      <div className="mt-6 space-y-3">
        {active.length === 0 && (
          <p className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-slate-500">
            No active requests. New requests appear here automatically.
          </p>
        )}

        {active.map((r) => (
          <div key={r.id} className="flex flex-wrap items-center gap-4 rounded-xl border border-slate-200 bg-white p-4">
            <Group value={r.group} />
            <div className="min-w-40 flex-1">
              <p className="font-semibold">
                {r.hospital}
                {r.urgency === "Critical" && (
                  <span className="ml-2 rounded-full bg-red-100 px-2 py-0.5 text-xs text-red-700">Critical</span>
                )}
              </p>
              <p className="text-sm text-slate-500">{r.units} unit(s), {r.distance} km away</p>
            </div>

            {r.status === "Pending" ? (
              <div className="flex w-full gap-2 sm:w-auto">
                <button onClick={() => respond(r.id, "Declined")}
                  className="flex-1 rounded-lg border border-slate-300 px-5 py-2 font-medium">
                  Decline
                </button>
                <button onClick={() => respond(r.id, "Accepted")}
                  className="flex-1 rounded-lg bg-maroon px-5 py-2 font-medium text-white">
                  Accept
                </button>
              </div>
            ) : (
              <span className={`font-medium ${r.status === "Accepted" ? "text-safe" : "text-slate-500"}`}>
                {r.status}
              </span>
            )}
          </div>
        ))}
      </div>

      {past.length > 0 && (
        <>
          <h3 className="mt-10 mb-3 font-semibold">Past requests</h3>
          <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
            {past.map((r) => (
              <div key={r.id} className="flex items-center gap-4 p-4">
                <Group value={r.group} muted />
                <p className="flex-1">{r.hospital}</p>
                <span className="text-sm text-slate-500">{r.requestStatus}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}