import { Navigate, Outlet } from "react-router-dom";
import { useRole } from "./role";

export default function RequireAdmin() {
  const { role } = useRole();
  if (role !== "admin") return <Navigate to="/dashboard" replace />;
  return <Outlet />;
}
