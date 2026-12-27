import { Link } from "react-router-dom";

const pages = {
  terms: ["Terms and Conditions", "[Placeholder: who may use LifeLink, donor and hospital responsibilities, limits of liability.]"],
  privacy: ["Privacy Policy", "[Placeholder: what data is collected (name, contact, blood group, location), why, how long it is kept and how to delete it.]"],
  forgot: ["Forgot password?", "Automatic password reset isn’t available yet. Send us a message with your account email."],
};

export default function Info({ type }) {
  const [title, text] = pages[type];
  return (
    <main className="mx-auto min-h-[60vh] max-w-2xl px-4 py-16">
      <h1 className="mb-4 font-display text-4xl font-extrabold">{title}</h1>
      <p className="mb-6 text-slate-600">{text}</p>
      <Link to="/#contact" className="btn btn-red">Contact us</Link>
    </main>
  );
}