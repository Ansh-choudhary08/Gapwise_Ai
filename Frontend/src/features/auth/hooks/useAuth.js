import { useContext } from "react";
import { AuthContext } from "../auth.context";
import { login, register, logout } from "../services/auth.api";

export const useAuth = () => {
    const context = useContext(AuthContext);
    const { user, setUser, loading, setLoading, error, setError } = context;

    const handleLogin = async ({ email, password }) => {
        setLoading(true);
        setError("");
        try {
            const data = await login({ email, password });
            if (data?.user) {
                setUser(data.user);
                return { success: true };
            }
            const msg = "Invalid email or password.";
            setError(msg);
            return { success: false, error: msg };
        } catch (err) {
            const msg = err.message || "Invalid email or password.";
            setError(msg);
            return { success: false, error: msg };
        } finally {
            setLoading(false);
        }
    };

    const handleRegister = async ({ username, email, password }) => {
        setLoading(true);
        setError("");
        try {
            const data = await register({ username, email, password });
            if (data?.user) {
                setUser(data.user);
                return { success: true };
            }
            const msg = "Registration failed.";
            setError(msg);
            return { success: false, error: msg };
        } catch (err) {
            const msg = err.message || "Registration failed.";
            setError(msg);
            return { success: false, error: msg };
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        setLoading(true);
        setError("");
        try {
            await logout();
            setUser(null);
        } catch (err) {
            setError(err.message || "Logout failed.");
        } finally {
            setLoading(false);
        }
    };

    return { user, loading, error, setError, handleRegister, handleLogin, handleLogout };
};
