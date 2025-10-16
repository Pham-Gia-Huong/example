import { useAuthContext } from "@/hooks/useAuth";
import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { ROUTES } from "./routes";

const ProtectRoutes = () => {
  const { isAuthenticated, isLoading } = useAuthContext();

  if (isLoading) {
    return <div> Loading... </div>;
  }

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.auth} replace />;
  }
  return <Outlet />;
};

export default ProtectRoutes;
