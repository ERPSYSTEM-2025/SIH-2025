// src/api/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "/users", // proxy handles http://127.0.0.1:5000
});

export default api;
