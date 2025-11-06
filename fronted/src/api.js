import axios from "axios";

const API = axios.create({
  baseURL: "https://student-86ck.onrender.com/api/students"
});

export default API;
