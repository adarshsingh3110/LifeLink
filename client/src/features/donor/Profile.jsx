import { useEffect, useState } from "react";
import api from "../../api/client.js";

const input = "w-full rounded-lg border border-gray-300 bg-white p-3";

export default function Profile() {
  const [form, setForm] = useState({
    group: "O+", gender: "Male", age: "", weight: "", phone: "", lastDonation: "", lat: null, lng: null,
  });
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  useEffect(() => {
    api.get("/donors/me").then(({ data }) => {
      const p = data.profile;
      if (!p) return;
      setForm({
        group: p.group, gender: p.gender, age: p.age, weight: p.weight, phone: p.phone,
        lastDonation: p.lastDonation?.slice(0, 10) || "",
        lng: p.location.coordinates[0], lat: p.location.coordinates[1],
      });
    }).catch(() => alert("Profile load nahi hui"));
  }, []);

  const getLocation = () =>
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => setForm((f) => ({ ...f, lat: coords.latitude, lng: coords.longitude })),
      () => alert("Location permission allow karo")
    );

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.put("/donors/me", { ...form, age: Number(form.age), weight: Number(form.weight) });
      alert("Profile saved");
    } catch (err) {
      alert(err.response?.data?.message || "Save nahi hua");
    }
  };

  return (
    <form onSubmit={submit} className="max-w-md space-y-4">
      <h2 className="text-2xl font-bold">My Profile</h2>

      <select className={input} name="group" value={form.group} onChange={change}>
        {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((g) => <option key={g}>{g}</option>)}
      </select>
      <select className={input} name="gender" value={form.gender} onChange={change}>
        <option>Male</option>
        <option>Female</option>
      </select>
      <input className={input} type="number" name="age" placeholder="Age (18-65)" min="18" max="65"
        value={form.age} onChange={change} required />
      <input className={input} type="number" name="weight" placeholder="Weight in kg (min 45)" min="45"
        value={form.weight} onChange={change} required />
      <input className={input} type="tel" name="phone" placeholder="10 digit phone" pattern="[6-9][0-9]{9}"
        value={form.phone} onChange={change} required />
      <label className="block">Last donation date
        <input className={input} type="date" name="lastDonation" value={form.lastDonation} onChange={change} />
      </label>

      <button type="button" onClick={getLocation} className="w-full rounded-lg border border-red-600 p-3 text-red-600">
        {form.lat === null ? "Use my location" : "Location added ✓"}
      </button>
      <button className="w-full rounded-lg bg-red-600 p-3 font-semibold text-white">Save</button>
    </form>
  );
}