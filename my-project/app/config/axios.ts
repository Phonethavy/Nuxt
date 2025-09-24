import axios from "axios";
import type { AxiosInstance } from "axios"; // ✅ ใช้ type-only import
import { API_PATHS } from "./apiPath";

// ✅ สร้าง Axios Instance พร้อมกำหนดค่าพื้นฐาน
const axiosInstance: AxiosInstance = axios.create({
    baseURL: API_PATHS.BASE_URL,
    timeout: 30000,
    headers: {
        "Content-Type": "application/json",
    },
    withCredentials: true, // ✅ ส่ง Cookies หรือ Token ไปกับคำขอ
});

// ✅ Interceptor เพื่อเพิ่ม Token อัตโนมัติ
axiosInstance.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default axiosInstance;
