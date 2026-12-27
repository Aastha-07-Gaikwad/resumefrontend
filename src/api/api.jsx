import axios from "axios"

export var SERVER_URL="https://jobmatcherback.onrender.com"
export var http = axios.create({
    baseURL:"http://localhost:8000",
    allowCredentials: true
})