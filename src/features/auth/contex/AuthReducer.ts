//reducer setup
import type { User, AuthState } from "../types/auth.types";
type AuthAction = | { type: "AUTH_DONE" } | { type: "AUTH_SUCCES", payload: User; } | { type: "AUTH_ERROR", payload: string; } | { type: "LOGOUT"; };


export const AuthReducer = (state: AuthState, action: AuthAction): AuthState => {
    switch (action.type) {
        case "AUTH_SUCCES":
            return { ...state, isLoading: false, user: action.payload, error: null };
        case "AUTH_ERROR":
            return { ...state, isLoading: false, error: action.payload };
        case "AUTH_DONE" :
            return {...state, isLoading: false}
        case "LOGOUT":
            return { ...state, error: null, user: null };
        default:
            return state;
    }
};