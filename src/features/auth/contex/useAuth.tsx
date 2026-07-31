// Custom hook — supaya komponen lain tidak perlu import useContext + AuthContext manual
import { useContext } from "react";
import type { AuthContextType } from "../types/auth.types";
import { AuthContext } from "./AuthContext";

export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth harus dipakai di dalam AuthProvider");
    }

    return context;
};
