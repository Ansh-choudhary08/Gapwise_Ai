import api, { getApiErrorMessage } from "../../../lib/api";

export async function register({ username, email, password }) {
    try {
        const response = await api.post("/api/auth/register", {
            username,
            email,
            password
        });

        return response.data;
    } catch (err) {
        throw new Error(getApiErrorMessage(err, "Registration failed."));
    }
}

export async function login({ email, password }) {
    try {
        const response = await api.post("/api/auth/login", {
            email,
            password
        });

        return response.data;
    } catch (err) {
        throw new Error(getApiErrorMessage(err, "Invalid email or password."));
    }
}

export async function logout() {
    try {
        const response = await api.get("/api/auth/logout");

        return response.data;
    } catch (err) {
        throw new Error(getApiErrorMessage(err, "Logout failed."));
    }
}

export async function getMe() {
    try {
        const response = await api.get("/api/auth/get-me");

        return response.data;
    } catch {
        return null;
    }
}
