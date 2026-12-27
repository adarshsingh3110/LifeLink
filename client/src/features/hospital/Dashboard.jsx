import { useEffect, useState } from "react";
import api from "../../api/client.js";

export default function Dashboard() {
  const [requests, setRequests] = useState([]);

  const load = () =>
    api.get("/requests/hospital").then(({ data }) => setRequests(data.requests)).catch(console.error);

  useEffect(() => {
    load();
    const timer = setInterval(load, 5000);
    return () => clearInterval(timer);
  }, []);

  const close = async (id, status) => {
    if (!window.confirm(`Request ko ${status} mark karein?`)) return;
    try {
      await api.patch(`/requests/${id}/close`, { status });
      load();
    } catch {
      alert("Update nahi hua");
    }
  };
    const donated = async (id, donorId) => {
    if (!window.confirm("Is donor ne blood donate kar diya?")) return;
    try {
      await api.patch(`/requests/${id}/donated`, { donorId });
      load();
    } catch (err) {
      alert(err.response?.data?.message || "Update nahi hua");
    }
  };

  return (
    <>
      <h2 className="mb-4 text-2xl font-bold">Live Dashboard</h2>
      {requests.map((r) => {
        const status = r.status || "Open";
        return (
          <div key={r._id} className="mb-4 overflow-x-auto rounded-2xl border border-gray-200 bg-white p-5">
            <h3 className="font-semibold">{r.group} • {r.units} unit(s) • {r.urgency} • {status}</h3>
            {r.responses.length === 0 && <p className="text-gray-500">No matching donors</p>}
            <table className="w-full text-left">
              <tbody>
                {r.responses.map((x) => (
                  <tr key={x._id} className="border-t border-gray-100">
                    <td className="p-2">{x.donor?.name}</td>
                    <td className="p-2">{x.status}</td>
                    <td className="p-2">{x.phone || "Hidden"}</td>
                    <td className="p-2">
  {x.donatedAt ? "Donated ✓" : x.status === "Accepted" && r.status !== "Cancelled" && (
    <button onClick={() => donated(r._id, x.donor._id)} className="text-red-600 underline">
      Donated
    </button>
  )}
</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {status === "Open" && (
              <div className="mt-3 flex gap-2">
                <button onClick={() => close(r._id, "Fulfilled")} className="rounded-lg bg-red-600 px-4 py-2 text-white">Fulfilled</button>
                <button onClick={() => close(r._id, "Cancelled")} className="rounded-lg border border-gray-300 px-4 py-2">Cancel</button>
              </div>
            )}
          </div>
        );
      })}
    </>
  );
}