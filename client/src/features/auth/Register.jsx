import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authRequest } from "../../api/auth.js";

const input =
  "w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-red-500";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "donor" });
  const navigate = useNavigate();

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const user = await authRequest("register", form);
      navigate(`/${user.role}`);
    } catch (err) {
      alert(err.response?.data?.message || "Server se connect nahi hua");
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-red-50 p-4">
      <form onSubmit={submit} className="w-full max-w-sm space-y-4 rounded-2xl bg-white p-6 shadow">
        <h1 className="text-3xl font-bold text-red-600">LifeLink</h1>
        <p className="text-gray-500">Create your account</p>

        <div className="grid grid-cols-2 gap-2">
          {["donor", "hospital"].map((role) => (
            <button key={role} type="button" onClick={() => setForm({ ...form, role })}
              className={`rounded-lg border p-3 font-semibold capitalize ${
                form.role === role ? "border-red-600 bg-red-600 text-white" : "border-gray-300 text-gray-600"
              }`}>
              {role}
            </button>
          ))}
        </div>

        <input className={input} name="name" value={form.name} onChange={change} required
          placeholder={form.role === "donor" ? "Full name" : "Hospital name"} />
        <input className={input} type="email" name="email" placeholder="Email"
          value={form.email} onChange={change} required />
        <input className={input} type="password" name="password" placeholder="Password (min 8)"
          minLength={8} value={form.password} onChange={change} required />

        <button className="w-full rounded-lg bg-red-600 p-3 font-semibold text-white hover:bg-red-700">
          Register
        </button>

        <p className="text-center text-sm text-gray-500">
          Already have an account? <Link to="/login" className="text-red-600">Login</Link>
        </p>
      </form>
    </main>
  );
}