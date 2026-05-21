import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, allowedRoles }) {

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // -------------------------
  // 1. NOT LOGGED IN
  // -------------------------
  if (!token) {
    return <Navigate to="/" replace />;
  }

  // -------------------------
  // 2. ROLE CHECK (RBAC)
  // -------------------------
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/dashboard" replace />;
  }

  // -------------------------
  // 3. ALLOWED ACCESS
  // -------------------------
  return children;
}