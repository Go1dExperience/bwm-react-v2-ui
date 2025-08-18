

import axios from "axios";

export const axiosInstance = axios.create({
	// TODO: replace with env
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
  timeout: 10000,
});
