import axios, { InternalAxiosRequestConfig } from "axios";

interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig {
  skipAuth?: boolean;
}

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

api.interceptors.request.use((config: CustomAxiosRequestConfig) => {
  const token = localStorage.getItem("token");

  if (!config.skipAuth && token) {
    config.headers.set("Authorization", `Bearer ${token}`);
  }

  return config;
});

export default api;