// src/routes/ProtectedRoute.jsx
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, allowedRole }) => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token) {
    // not logged in → go to login
    return <Navigate to="/login" />;
  }

  if (allowedRole && role !== allowedRole) {
    // logged in but wrong role → redirect to correct dashboard
    if (role === "admin") return <Navigate to="/admin" />;
    if (role === "doctor") return <Navigate to="/doctor" />;
    return <Navigate to="/patient" />;
  }

  return children;
};

export default ProtectedRoute;
