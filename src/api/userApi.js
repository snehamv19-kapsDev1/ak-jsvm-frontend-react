import { CONFIG } from "../config/constants";

// Example: Axios instance for Auth Service
import axios from "axios";

const userApi = axios.create({
  baseURL: CONFIG.USER_SERVICE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export default userApi;