import { useAuth } from "../../hooks/useAuth";
import { Outlet, Navigate } from "react-router-dom";

export function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) return null;
  return isAuthenticated ? <Outlet /> : <Navigate to="/signin" replace />;
}

export function PublicRoute() {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) return null;
  return isAuthenticated ? <Navigate to="/" replace /> : <Outlet />;
}

export function UnknownRoute() {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) return null;
  return (<Navigate to={isAuthenticated ? "/" : "/signin"} replace /> );
}