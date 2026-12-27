import { useState } from "react";

export default function ThemeToggle({ className = "" }) {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  const toggle = () => {
    document.documentElement.classList.toggle("dark", !dark);
    localStorage.setItem("theme", dark ? "light" : "dark");
    setDark(!dark);
  };
  return (
    <button onClick={toggle} aria-label={dark ? "Use light theme" : "Use dark theme"}
      className={`h-10 w-10 shrink-0 rounded-full border border-slate-300 bg-white text-lg ${className}`}>
      {dark ? "☀" : "☾"}
    </button>
  );
}