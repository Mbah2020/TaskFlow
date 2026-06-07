import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import LoadingSpinner from "../components/ui/LoadingSpinner";

export default function GuestRoute() {
  const { user, initializing } = useAuth();

  if (initializing) {
    return <LoadingSpinner label="Loading..." fullPage />;
  }

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}
