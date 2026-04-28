import { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

const ProtectedAdminRoute = ({ children }: { children: ReactNode }) => {
  const { user, isAdmin, loading } = useAuth();

  if (loading) {
    return (
      <div className="container-tight py-32 text-center text-foreground-muted">
        Loading…
      </div>
    );
  }

  if (!user) return <Navigate to="/auth" replace />;
  if (!isAdmin) {
    return (
      <div className="container-tight py-32 text-center">
        <h1 className="font-display text-2xl text-navy mb-3">Access denied</h1>
        <p className="text-foreground-muted">
          Your account does not have admin privileges.
        </p>
      </div>
    );
  }

  return <>{children}</>;
};

export default ProtectedAdminRoute;