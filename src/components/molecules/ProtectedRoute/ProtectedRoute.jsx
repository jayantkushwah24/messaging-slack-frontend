import { useAuth } from "@/hooks/context/useAuth";
import { LucideLoader2 } from "lucide-react";
import { useEffect } from "react";
import { Navigate } from "react-router";

export const ProtectedRoute = ({ children }) => {
  const { auth } = useAuth();

  if (auth.isLoading) {
    return <div><LucideLoader2 className="animate-spin" /> Loading...</div>;
  }

  if (!auth.user || !auth.token) {
    return <Navigate to="/auth/signin" replace />;
  }

  return children;
};
