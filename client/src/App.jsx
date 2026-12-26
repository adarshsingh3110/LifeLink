import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./features/auth/Login.jsx";
import Register from "./features/auth/Register.jsx";
import AppLayout from "./components/layout/AppLayout.jsx";
import Requests from "./features/donor/Requests.jsx";
import Profile from "./features/donor/Profile.jsx";
import History from "./features/donor/History.jsx";
import NewRequest from "./features/hospital/NewRequest.jsx";
import Dashboard from "./features/hospital/Dashboard.jsx";
import VerifyHospitals from "./features/admin/VerifyHospitals.jsx";
import ProtectedRoute from "./routes/ProtectedRoute.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/donor" element={<ProtectedRoute role="donor"><AppLayout role="donor" /></ProtectedRoute>}>
        <Route index element={<Requests />} />
        <Route path="history" element={<History />} />
        <Route path="profile" element={<Profile />} />
      </Route>

      <Route path="/hospital" element={<ProtectedRoute role="hospital"><AppLayout role="hospital" /></ProtectedRoute>}>
        <Route index element={<Dashboard />} />
        <Route path="new" element={<NewRequest />} />
      </Route>

      <Route path="/admin" element={<ProtectedRoute role="admin"><AppLayout role="admin" /></ProtectedRoute>}>
        <Route index element={<VerifyHospitals />} />
      </Route>

      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}
