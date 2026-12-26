import api from "../../api/client.js";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const groups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const input = "w-full rounded-lg border border-gray-300 bg-white p-3";

export default function NewRequest() {
  const [form, setForm] = useState({ group: "O+", units: 1, urgency: "Urgent" });
  const navigate = useNavigate();

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
  e.preventDefault();
  navigator.geolocation.getCurrentPosition(
    async ({ coords }) => {
      try {
        const { data } = await api.post("/requests", {
          ...form, units: Number(form.units), lat: coords.latitude, lng: coords.longitude,
        });
        alert(`${data.matched} donor(s) matched`);
        navigate("/hospital");
      } catch (err) {
        alert(err.response?.data?.message || "Request nahi gayi");
      }
    },
    () => alert("Location permission allow karo")
  );
};

  return (
    <form onSubmit={submit} className="max-w-md space-y-4">
      <h2 className="text-2xl font-bold">New Blood Request</h2>

      <label className="block">Blood group
        <select className={input} name="group" value={form.group} onChange={change}>
          {groups.map((g) => <option key={g}>{g}</option>)}
        </select>
      </label>

      <label className="block">Units
        <input className={input} type="number" name="units" min="1" max="10"
          value={form.units} onChange={change} required />
      </label>

      <label className="block">Urgency
        <select className={input} name="urgency" value={form.urgency} onChange={change}>
          <option>Urgent</option>
          <option>Critical</option>
        </select>
      </label>

      <button className="w-full rounded-lg bg-red-600 p-3 font-semibold text-white">
        Send Request
      </button>
    </form>
  );
}