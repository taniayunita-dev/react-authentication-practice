// komponen AuthProvider
import { useReducer, useEffect } from "react";
import type { ReactNode } from 'react';
import { logout, register, login } from "../services/fakeAuth";
import type { AuthState, AuthContextType, LoginCredentials, RegisterCredentials } from "../types/auth.types";
import { AuthContext } from "./AuthContext";
import { AuthReducer } from "./AuthReducer";


const session_key = "fake_auth_session";


const initialState: AuthState = {
    user: null,
    error: null,
    isLoading: true

};


const AuthProvider = ({ children }: { children: ReactNode; }) => {
    const [state, dispatch] = useReducer(AuthReducer, initialState);


    // Persistence: restore session saat app pertama kali load
    useEffect(() => {
        const savedUser = localStorage.getItem(session_key);
        if (savedUser) {
            dispatch({
                type: "AUTH_SUCCES", payload: JSON.parse(savedUser)
            });
        } else {
            dispatch({ type: "AUTH_DONE" });
        }
    }, []);

    const handleLogin = async (credential: LoginCredentials) => {
        // dispatch({ type: "AUTH_START" });
        try {
            const user = await login(credential);
            localStorage.setItem(session_key, JSON.stringify(user));
            dispatch({ type: "AUTH_SUCCES", payload: user });
        } catch (err) {
            const message = err instanceof Error ? err.message : "Login Gagal";
            dispatch({ type: "AUTH_ERROR", payload: message });
            throw err;
        }
    };

    const handleRegister = async (payload: RegisterCredentials) => {
        // dispatch({ type: "AUTH_START" });
        try {
            const user = await register(payload);
            localStorage.setItem(session_key, JSON.stringify(user));
            dispatch({ type: "AUTH_SUCCES", payload: user });

        } catch (err) {
            const message = err instanceof Error ? err.message : "Registrasi gagal";
            dispatch({ type: "AUTH_ERROR", payload: message });
            throw err;
        }
    };

    const handleLogout = async () => {

        try {
            await logout();
            localStorage.removeItem(session_key);
            dispatch({ type: "LOGOUT" });
        } catch (err) {
            console.log("Logout failed => ", err);

        }
    };

    const value: AuthContextType = {
        error: state.error,
        isLoading: state.isLoading,
        user: state.user,
        isAuthenticated: !!state.user,
        login: handleLogin,
        register: handleRegister,
        logout: handleLogout

    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthProvider;

