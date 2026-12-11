import axios from "axios";
import { API_URL } from "./url_helper";

export default function AuthUser() {
    const http = axios.create({
        baseURL: API_URL,
        headers: { "Content-Type": "application/json" },
    });

    const https = axios.create({
        baseURL: API_URL,
        headers: { "Content-Type": "multipart/form-data" },
    });

    [http, https].forEach((instance) => {
        instance.interceptors.request.use((config) => {
            const isAdminRoute = window.location.pathname.startsWith("/admin");
            const token = isAdminRoute
                ? localStorage.getItem("adminToken") || localStorage.getItem("token")
                : localStorage.getItem("token");

            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
            return config;
        });

        instance.interceptors.response.use(
            (res) => res,
            (err) => {
                if (err.response?.status === 401) {
                    const isAdminRoute = window.location.pathname.startsWith("/admin");

                    if (isAdminRoute) {
                        localStorage.removeItem("adminToken");
                        localStorage.removeItem("adminUser");
                        if (window.location.pathname !== "/admin/login") {
                            window.location.href = "/admin/login";
                        }
                    } else {
                        localStorage.removeItem("token");
                        localStorage.removeItem("user");
                        if (window.location.pathname !== "/login") {
                            window.location.href = "/login";
                        }
                    }
                }
                return Promise.reject(err);
            }
        );
    });

    return { http, https };
}