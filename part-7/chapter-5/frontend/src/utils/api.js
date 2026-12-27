import axios from "axios";

let token = null;

export const setToken = (newToken) => {
    token = newToken;
};

const api = axios.create({ baseURL: "/api" });

api.interceptors.request.use((config) => {
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;
