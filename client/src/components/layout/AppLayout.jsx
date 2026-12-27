import { NavLink, Outlet, useNavigate } from "react-router-dom";

const menus = {
  donor: [
    { to: "/donor", label: "Requests" },
    { to: "/donor/history", label: "History" },
    { to: "/donor/profile", label: "Profile" },
  ],
  hospital: [
    { to: "/hospital", label: "Dashboard" },
    { to: "/hospital/new", label: "New Request" },
  ],
  admin: [{ to: "/admin", label: "Verify" }],
};

export default function AppLayout({ role }) {
  const navigate = useNavigate();

const logout = () => {
localStorage.removeItem("token");
localStorage.removeItem("user");
  navigate("/login");
};
  return (
    <div className="min-h-screen bg-gray-50 lg:flex">
      <aside className="hidden w-60 border-r border-gray-200 bg-white p-4 lg:block">
        <h1 className="text-2xl font-bold text-red-600">LifeLink</h1>
      </aside>

      <nav className="fixed inset-x-0 bottom-0 flex border-t border-gray-200 bg-white lg:absolute lg:top-16 lg:right-auto lg:bottom-auto lg:w-60 lg:flex-col lg:gap-1 lg:border-0 lg:p-3">
        {menus[role].map((item) => (
          <NavLink key={item.to} to={item.to} end
            className={({ isActive }) =>
              `flex-1 p-4 text-center font-medium lg:flex-none lg:rounded-lg lg:p-3 lg:text-left ${
                isActive ? "bg-red-50 text-red-600" : "text-gray-600"
              }`
            }>
            {item.label}
          </NavLink>
        ))}
    <button onClick={logout} className="flex-1 p-4 font-medium text-gray-600 lg:flex-none lg:p-3 lg:text-left">
  Logout
</button>
      </nav>

      <main className="flex-1 p-4 pb-24 lg:p-8">
        <Outlet />
      </main>
    </div>
  );
}