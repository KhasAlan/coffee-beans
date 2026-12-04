
import axios from "axios";

const API_BASE_URL =
  typeof window === "undefined"
    ? `${process.env.NEXTAUTH_URL || "http://localhost:3001"}/api`
    : process.env.NEXT_PUBLIC_SERVER_URL || "/api";

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});




// api.interceptors.request.use((config) => {
//     if (typeof window !== 'undefined') {
//         const token = localStorage.getItem('token');
//         if (token) {
//             config.headers.Authorization = `Bearer ${token}`;
//         }
//     }
//     return config;
// });
