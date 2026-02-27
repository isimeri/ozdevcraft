import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./AuthContext";

export default function RequireAuth() {
  const { user, userLoading } = useAuth();

  if (userLoading) return <p>Loading...</p>;

  if (!user) return <Navigate to="/" replace />;

  return <Outlet />;
}