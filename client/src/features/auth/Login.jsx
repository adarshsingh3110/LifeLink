import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authRequest } from "../../api/auth.js";

const input =
  "w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-red-500";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const user = await authRequest("login", form);
      navigate(`/${user.role}`);
    } catch (err) {
      alert(err.response?.data?.message || "Server se connect nahi hua");
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-red-50 p-4">
      <form onSubmit={submit} className="w-full max-w-sm space-y-4 rounded-2xl bg-white p-6 shadow">
        <h1 className="text-3xl font-bold text-red-600">LifeLink</h1>
        <p className="text-gray-500">Login to continue</p>

        <input className={input} type="email" name="email" placeholder="Email"
          value={form.email} onChange={change} required />
        <input className={input} type="password" name="password" placeholder="Password"
          value={form.password} onChange={change} required />

        <button className="w-full rounded-lg bg-red-600 p-3 font-semibold text-white hover:bg-red-700">
          Login
        </button>

        <p className="text-center text-sm text-gray-500">
          New here? <Link to="/register" className="text-red-600">Register</Link>
        </p>
      </form>
    </main>
  );
}