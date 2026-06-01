import { CONFIG } from "../config/constants";

// Example: Axios instance for Auth Service
import axios from "axios";

const contentApi = axios.create({
  baseURL: CONFIG.CONTENT_SERVICE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export default contentApi;