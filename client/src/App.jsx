import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import PublicLayout from "./components/layout/PublicLayout.jsx";
import AppLayout from "./components/layout/AppLayout.jsx";
import ThemeToggle from "./components/common/ThemeToggle.jsx";
import Landing from "./features/public/Landing.jsx";
import Info from "./features/public/Info.jsx";
import Login from "./features/auth/Login.jsx";
import Register from "./features/auth/Register.jsx";
import Requests from "./features/donor/Requests.jsx";
import Profile from "./features/donor/Profile.jsx";
import History from "./features/donor/History.jsx";
import NewRequest from "./features/hospital/NewRequest.jsx";
import Dashboard from "./features/hospital/Dashboard.jsx";
import VerifyHospitals from "./features/admin/VerifyHospitals.jsx";
import ProtectedRoute from "./routes/ProtectedRoute.jsx";

const guard = (role) => <ProtectedRoute role={role}><AppLayout role={role} /></ProtectedRoute>;

export default function App() {
  const { pathname } = useLocation();
  return (
    <>
      {/^\/(donor|hospital|admin)/.test(pathname) && <ThemeToggle className="absolute top-3 right-3 z-20" />}
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/terms" element={<Info type="terms" />} />
          <Route path="/privacy" element={<Info type="privacy" />} />
          <Route path="/forgot-password" element={<Info type="forgot" />} />
        </Route>
        <Route path="/donor" element={guard("donor")}>
          <Route index element={<Requests />} />
          <Route path="history" element={<History />} />
          <Route path="profile" element={<Profile />} />
        </Route>
        <Route path="/hospital" element={guard("hospital")}>
          <Route index element={<Dashboard />} />
          <Route path="new" element={<NewRequest />} />
        </Route>
        <Route path="/admin" element={guard("admin")}>
          <Route index element={<VerifyHospitals />} />
        </Route>
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}