import axios from "axios"

export var SERVER_URL = "https://resumebackend-qs2h.onrender.com"

export var http = axios.create({
    baseURL: SERVER_URL,
    withCredentials: true
})