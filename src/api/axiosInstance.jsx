import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://libraryback-aeme.onrender.com/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosInstance;
