import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children, role }) => {
  const { isLoggedIn, loading, user } = useAuth();
  const location = useLocation();

  if (loading) return <div className="p-6">Loading...</div>;
  if (!isLoggedIn) return <Navigate to="/login" state={{ from: location }} replace />;
  if (role && user?.role !== role) {
    return <Navigate to={user?.role === "admin" ? "/admin" : "/profile"} replace />;
  }

  return children;
};

export default ProtectedRoute;