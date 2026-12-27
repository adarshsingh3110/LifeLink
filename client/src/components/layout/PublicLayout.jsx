import { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import ThemeToggle from "../common/ThemeToggle.jsx";

const links = [["Home", "/#home"], ["About", "/#about"], ["Contact", "/#contact"]];

export default function PublicLayout() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const target = hash && document.querySelector(hash);
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <>
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
          <Link to="/" className="font-display text-2xl font-extrabold text-maroon">♥ LifeLink</Link>
          <nav className="order-last flex w-full justify-center gap-6 md:order-none md:w-auto">
            {links.map(([label, to]) => <Link key={to} to={to} className="hover:text-pulse">{label}</Link>)}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <Link to="/login" className="px-2 font-semibold">Login</Link>
            <Link to="/register" className="btn btn-red !px-4 !py-2">Sign Up</Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div key={pathname} className="page"><Outlet /></div>

      <footer className="bg-maroon px-4 py-10 text-white">
        <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-3">
          <div className="flex flex-col gap-2">
            <b>Quick links</b>
            {links.map(([label, to]) => <Link key={to} to={to}>{label}</Link>)}
          </div>
          <div className="space-y-2">
            <b>Contact</b>
            <p>[Your email]</p><p>[Your phone]</p><p>[Your city]</p>
          </div>
          <div className="flex flex-col gap-2">
            <b>Legal</b>
            <Link to="/terms">Terms and Conditions</Link>
            <Link to="/privacy">Privacy Policy</Link>
          </div>
        </div>
        <p className="mx-auto mt-8 max-w-6xl text-sm opacity-80">© {new Date().getFullYear()} LifeLink</p>
      </footer>
    </>
  );
}