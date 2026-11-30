import { useAuth } from "@/hooks/context/useAuth";
import { LucideLoader2 } from "lucide-react";
import { Navigate } from "react-router";

export const ProtectedRoute = ({ children }) => {
  const { auth } = useAuth();

  if (auth.isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center gap-3 bg-slate-50 text-sm text-slate-600 dark:bg-slate-950 dark:text-slate-300">
        <LucideLoader2 className="size-5 animate-spin" aria-hidden="true" />
        <span>Loading your account...</span>
      </main>
    );
  }

  if (!auth.user || !auth.token) {
    return <Navigate to="/auth/signin" replace />;
  }

  return children;
};
