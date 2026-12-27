import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/client.js";
import useLiveRefresh from "../../hooks/useLiveRefresh.js";

const colors = {
  Accepted: "text-safe", Pending: "text-slate-500", Declined: "text-slate-500",
};

export default function Dashboard() {
  const [requests, setRequests] = useState([]);

  const load = () =>
    api.get("/requests/hospital").then(({ data }) => setRequests(data.requests)).catch(console.error);

  useLiveRefresh(load);

  const update = async (question, url, body) => {
    if (!window.confirm(question)) return;
    try {
      await api.patch(url, body);
      load();
    } catch (err) {
      alert(err.response?.data?.message || "Update nahi hua");
    }
  };

  const isOpen = (r) => !r.status || r.status === "Open";
  const open = requests.filter(isOpen);
  const all = requests.flatMap((r) => r.responses);
  const stats = [
    ["Open requests", open.length],
    ["Donors accepted", open.flatMap((r) => r.responses).filter((x) => x.status === "Accepted").length],
    ["Donations confirmed", all.filter((x) => x.donatedAt).length],
  ];

  const card = (r) => (
    <article key={r._id} className="rounded-2xl border border-slate-200 bg-white p-4">
      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded-lg bg-red-50 px-3 py-2 text-lg font-semibold text-maroon">{r.group}</span>
        <p className="flex-1 font-semibold">{r.units} unit(s), {r.urgency}</p>
        <span className={`rounded-full bg-slate-100 px-3 py-1 text-sm font-medium ${isOpen(r) ? "text-safe" : "text-slate-500"}`}>
          {r.status || "Open"}
        </span>
      </div>

      {r.responses.length === 0 && <p className="mt-3 text-slate-500">No matching donors</p>}

      {r.responses.map((x) => (
        <div key={x._id} className="mt-3 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-3">
          <p className="min-w-32 flex-1">{x.donor?.name}</p>
          <span className={`text-sm font-medium ${colors[x.status]}`}>{x.status}</span>
          {x.phone && <a href={`tel:${x.phone}`} className="font-semibold text-red-600">Call {x.phone}</a>}
          {x.donatedAt ? (
            <span className="text-sm text-safe">Donated ✓</span>
          ) : (
            x.status === "Accepted" && r.status !== "Cancelled" && (
              <button className="rounded-lg border border-slate-300 px-3 py-1 text-sm"
                onClick={() => update("Is donor ne blood donate kar diya?", `/requests/${r._id}/donated`, { donorId: x.donor._id })}>
                Confirm donation
              </button>
            )
          )}
        </div>
      ))}

      {isOpen(r) && (
        <div className="mt-4 flex gap-2">
          {["Fulfilled", "Cancelled"].map((status) => (
            <button key={status}
              className={`rounded-lg px-4 py-2 font-medium ${status === "Fulfilled" ? "bg-maroon text-white" : "border border-slate-300"}`}
              onClick={() => update(`Request ko ${status} mark karein?`, `/requests/${r._id}/close`, { status })}>
              {status === "Fulfilled" ? "Mark fulfilled" : "Cancel"}
            </button>
          ))}
        </div>
      )}
    </article>
  );

  return (
    <div className="mx-auto max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pr-12">
        <h2 className="text-2xl font-semibold">Dashboard</h2>
        <Link to="/hospital/new" className="btn btn-red">New request</Link>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-3">
        {stats.map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-slate-200 bg-white p-4">
            <p className="font-display text-3xl font-extrabold">{value}</p>
            <p className="text-sm text-slate-500">{label}</p>
          </div>
        ))}
      </div>

      <h3 className="mt-8 mb-3 font-semibold">Open requests</h3>
      <div className="space-y-3">
        {open.length ? open.map(card) : <p className="text-slate-500">No open requests.</p>}
      </div>

      <h3 className="mt-8 mb-3 font-semibold">Past requests</h3>
      <div className="space-y-3">{requests.filter((r) => !isOpen(r)).map(card)}</div>
    </div>
  );
}