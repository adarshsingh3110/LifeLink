import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/client.js";

function Section({ id, title, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && e.target.classList.add("show"), { threshold: 0.1 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <section id={id} ref={ref} className="reveal mx-auto max-w-6xl scroll-mt-32 px-4 py-16">
      <h2 className="mb-8 font-display text-3xl font-extrabold">{title}</h2>
      {children}
    </section>
  );
}

const steps = [
  ["A hospital asks", "A verified hospital posts the blood group, units and urgency."],
  ["LifeLink matches", "Compatible, eligible donors within 25 km see the request."],
  ["A donor accepts", "Only then does the hospital get the donor’s phone number."],
];
const groups = [
  ["O-", "O-"], ["O+", "O-, O+"], ["A-", "O-, A-"], ["A+", "O-, O+, A-, A+"],
  ["B-", "O-, B-"], ["B+", "O-, O+, B-, B+"], ["AB-", "O-, A-, B-, AB-"], ["AB+", "All groups"],
];

export default function Landing() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [note, setNote] = useState("");
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const send = async (e) => {
    e.preventDefault();
    setNote("Sending…");
    try {
      await api.post("/contact", form);
      setForm({ name: "", email: "", message: "" });
      setNote("Message sent.");
    } catch (err) {
      setNote(err.response?.data?.message || "Message not sent. Please try again.");
    }
  };

  return (
    <main>
      <section id="home" className="mx-auto grid max-w-6xl scroll-mt-32 items-center gap-10 px-4 py-20 md:grid-cols-2">
        <div>
          <h1 className="font-display text-5xl font-extrabold leading-tight md:text-6xl">When blood can’t wait, find a donor nearby</h1>
          <p className="my-6 text-lg text-slate-600">LifeLink connects verified hospitals with eligible donors close by.</p>
          <div className="flex flex-wrap gap-3">
            <Link to="/register?role=donor" className="btn btn-red">Donate Blood</Link>
            <Link to="/register?role=hospital" className="btn btn-line">Find Blood</Link>
          </div>
          <p className="mt-3 text-sm text-slate-500">Blood requests are posted by verified hospitals.</p>
        </div>
       <div className="relative mx-auto w-full max-w-md pb-32">
  <svg viewBox="0 0 300 200" className="w-full text-pulse" fill="none" stroke="currentColor" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <path d="M150 10C150 10 85 85 85 125a65 65 0 00130 0C215 85 150 10 150 10z" fill="currentColor" stroke="none" opacity=".3" />
    <path d="M0 125H95l15-30 22 70 25-100 20 60h123" strokeWidth="3" opacity=".35" />
    <path className="beat" d="M0 125H95l15-30 22 70 25-100 20 60h123" strokeWidth="5" />
  </svg>

  <div className="float absolute bottom-0 left-0 w-64 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl">
    <p className="text-xs text-slate-500">Example request</p>
    <div className="mt-2 flex items-center gap-3">
      <span className="rounded-xl bg-red-50 px-3 py-2 font-display text-2xl font-extrabold text-maroon">O+</span>
      <div>
        <p className="font-semibold">City Hospital</p>
        <p className="text-sm text-slate-500">2 units, 3 km away</p>
      </div>
    </div>
    <p className="mt-3 text-sm font-semibold text-safe">✓ Donor accepted</p>
  </div>
</div>
      </section>

      <Section title="How it works">
        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map(([t, d], i) => (
            <li key={t} className="border-t-4 border-pulse pt-4">
              <h3 className="text-xl font-semibold">{i + 1}. {t}</h3>
              <p className="mt-2 text-slate-600">{d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Blood group compatibility">
        <p className="mb-4 text-slate-600">For red cell transfusion. A hospital always confirms with testing.</p>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {groups.map(([g, from]) => (
            <div key={g} className="rounded-2xl bg-white p-4">
              <p className="font-display text-3xl font-extrabold text-maroon">{g}</p>
              <p className="text-sm text-slate-600">Can receive: {from}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Why donating matters">
        <p className="max-w-2xl text-lg text-slate-600">Blood can’t be manufactured. Patients in surgery, accidents, childbirth and long-term treatment depend on people who choose to give it.</p>
        <p className="mt-4 text-slate-500">[Placeholder: add a verified statistic or a real donor story, with its source]</p>
      </Section>

      <Section id="about" title="About LifeLink">
        <p className="max-w-2xl text-lg text-slate-600">LifeLink helps hospitals reach suitable donors quickly. Donors choose whether to respond, and their number stays hidden until they accept.</p>
      </Section>

      <Section id="contact" title="Contact us">
        <form onSubmit={send} className="max-w-lg space-y-3">
          <input className="field" name="name" placeholder="Name" aria-label="Name" value={form.name} onChange={change} required />
          <input className="field" type="email" name="email" placeholder="Email" aria-label="Email" value={form.email} onChange={change} required />
          <textarea className="field" name="message" rows="4" placeholder="Message" aria-label="Message" value={form.message} onChange={change} required />
          <button className="btn btn-red">Send message</button>
          <p role="status">{note}</p>
        </form>
      </Section>
    </main>
  );
}