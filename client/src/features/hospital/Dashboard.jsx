import { useEffect, useState } from "react";
import api from "../../api/client.js";

export default function Dashboard() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    const load = () => api.get("/requests/hospital").then(({ data }) => setRequests(data.requests)).catch(console.error);
    load();
    const timer = setInterval(load, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <h2 className="mb-4 text-2xl font-bold">Live Dashboard</h2>
      {requests.map((r) => (
        <div key={r._id} className="mb-4 overflow-x-auto rounded-2xl border border-gray-200 bg-white p-5">
          <h3 className="font-semibold">{r.group} • {r.units} unit(s) • {r.urgency}</h3>
          {r.responses.length === 0 && <p className="text-gray-500">No matching donors</p>}
          <table className="w-full text-left">
            <tbody>
              {r.responses.map((x) => (
                <tr key={x._id} className="border-t border-gray-100">
                  <td className="p-2">{x.donor?.name}</td>
                  <td className="p-2">{x.status}</td>
                  <td className="p-2">{x.phone || "Hidden"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </>
  );
}