import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import LoadingSpinner from "../components/ui/LoadingSpinner";

export default function ProtectedRoute() {
  const { user, initializing } = useAuth();

  if (initializing) {
    return <LoadingSpinner label="Checking session..." fullPage />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
