import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { authRequest } from "../../api/auth.js";

export default function Register() {
  const [params] = useSearchParams();
  const [form, setForm] = useState({
    role: params.get("role") === "hospital" ? "hospital" : "donor",
    name: "", email: "", phone: "", bloodGroup: "", city: "", password: "", confirm: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const donor = form.role === "donor";
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!/^[6-9]\d{9}$/.test(form.phone)) return setError("Enter a 10 digit mobile number.");
    if (donor && !form.bloodGroup) return setError("Choose your blood group.");
    if (form.password.length < 8) return setError("Password needs at least 8 characters.");
    if (form.password !== form.confirm) return setError("Passwords don’t match.");
    setError("");
    try {
      const { confirm, ...data } = form;
      const user = await authRequest("register", data);
      navigate(`/${user.role}`);
    } catch (err) {
      setError(err.response?.data?.message || "Can’t reach the server. Try again.");
    }
  };

  const input = (name, label, type = "text") => (
    <input className="field" name={name} type={type} placeholder={label} aria-label={label} value={form[name]} onChange={change} required />
  );

  return (
    <main className="flex justify-center px-4 py-12">
      <form onSubmit={submit} className="w-full max-w-md space-y-3 rounded-3xl bg-white p-8 shadow-xl">
        <h1 className="font-display text-3xl font-extrabold">Create your account</h1>
        <select className="field" name="role" aria-label="Account type" value={form.role} onChange={change}>
          <option value="donor">I want to donate</option>
          <option value="hospital">I’m a hospital</option>
        </select>
        {input("name", donor ? "Full name" : "Hospital name")}
        {input("email", "Email", "email")}
        {input("phone", "Phone", "tel")}
        {donor && (
          <select className="field" name="bloodGroup" aria-label="Blood group" value={form.bloodGroup} onChange={change}>
            <option value="">Blood group</option>
            {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((g) => <option key={g}>{g}</option>)}
          </select>
        )}
        {input("city", "City")}
        {input("password", "Password (8 or more characters)", "password")}
        {input("confirm", "Confirm password", "password")}
        {error && <p role="alert" className="text-red-600">{error}</p>}
        <button className="btn btn-red w-full">Sign Up</button>
        <p className="text-center text-sm">Have an account? <Link to="/login" className="text-red-600">Login</Link></p>
      </form>
    </main>
  );
}