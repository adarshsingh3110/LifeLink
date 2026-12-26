import { useEffect, useState } from "react";
import api from "../../api/client.js";

export default function VerifyHospitals() {
  const [list, setList] = useState([]);

  useEffect(() => {
    api.get("/admin/hospitals")
      .then(({ data }) => setList(data.hospitals))
      .catch(() => alert("List load nahi hui"));
  }, []);

  const update = async (id, isVerified) => {
    try {
      const { data } = await api.patch(`/admin/hospitals/${id}`, { isVerified });
      setList((old) => old.map((h) => (h._id === id ? data.hospital : h)));
    } catch {
      alert("Update nahi hua");
    }
  };

  return (
    <>
      <h2 className="mb-4 text-2xl font-bold">Verify Hospitals</h2>
      {list.length === 0 && <p className="text-gray-500">Koi hospital nahi hai</p>}

      <div className="space-y-3">
        {list.map((h) => (
          <div key={h._id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gray-200 bg-white p-4">
            <div>
              <p className="font-semibold">{h.name}</p>
              <p className="text-gray-500">{h.email} • {h.isVerified ? "Verified" : "Not verified"}</p>
            </div>
            <button onClick={() => update(h._id, !h.isVerified)}
              className="rounded-lg bg-red-600 px-4 py-2 text-white">
              {h.isVerified ? "Remove" : "Approve"}
            </button>
          </div>
        ))}
      </div>
    </>
  );
}