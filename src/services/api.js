import axios from "axios";

const api = axios.create({
  baseURL: "https://carzone-backend-v0h4.onrender.com"
});

export default api;