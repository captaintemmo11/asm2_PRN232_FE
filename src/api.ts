import axios from "axios";

const api = axios.create({
  baseURL: "https://asm2-prn232-be.onrender.com",
  withCredentials: false,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
