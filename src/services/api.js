import axios from "axios";

const API = axios.create({
  baseURL: "https://deploying-backend-2-ble1.onrender.com/api", // backend URL
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;
