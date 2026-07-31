import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../features/auth/contex/useAuth";

const ProtectedRoute = ({ children }: { children: ReactNode; }) => {
    const { isAuthenticated, isLoading } = useAuth();



    if (isLoading) {
        return <p> Memuat session Storage yaaa...</p>;
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;;
    }

    return <>{children}</>;
};

export default ProtectedRoute;