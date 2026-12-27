import axios from "axios"

export var SERVER_URL = "https://resumebackend-qs2h.onrender.com"
export var http = axios.create({
    baseURL: "https://resumebackend-qs2h.onrender.com",
    allowCredentials: true
})