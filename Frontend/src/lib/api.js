import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",
    withCredentials: true,
});

export function getApiErrorMessage(err, fallback = "Something went wrong. Please try again.") {
    if (err?.response?.data?.message) {
        return err.response.data.message;
    }
    if (err?.message === "Network Error") {
        return "Cannot reach server. Please check that the backend is running.";
    }
    return fallback;
}

export default api;
