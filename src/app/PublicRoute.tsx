import { Navigate } from "react-router-dom";
import { useAuth } from "../features/auth/context/useAuth";

export const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) return <div>Cargando pagina</div>;

  if (isAuthenticated) {
    return <Navigate to="/home" />;
  }

  return <>{children}</>;
};
