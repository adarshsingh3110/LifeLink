import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authRequest } from "../../api/auth.js";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const user = await authRequest("login", form);
      navigate(`/${user.role}`);
    } catch (err) {
      setError(err.response?.data?.message || "Can’t reach the server. Try again.");
    }
  };
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-4 py-12">
      <form onSubmit={submit} className="w-full max-w-sm space-y-4 rounded-3xl bg-white p-8 shadow-xl">
        <h1 className="font-display text-3xl font-extrabold">Welcome back</h1>
        <input className="field" type="email" name="email" placeholder="Email" aria-label="Email" value={form.email} onChange={change} required />
        <div className="relative">
          <input className="field pr-16" type={show ? "text" : "password"} name="password" placeholder="Password" aria-label="Password" value={form.password} onChange={change} required />
          <button type="button" onClick={() => setShow(!show)} className="absolute inset-y-0 right-4 text-sm font-semibold">{show ? "Hide" : "Show"}</button>
        </div>
        <Link to="/forgot-password" className="block text-right text-sm text-red-600">Forgot password?</Link>
        {error && <p role="alert" className="text-red-600">{error}</p>}
        <button className="btn btn-red w-full">Login</button>
        <p className="text-center text-sm">New here? <Link to="/register" className="text-red-600">Sign Up</Link></p>
      </form>
    </main>
  );
}