import React, { useEffect, useState } from 'react'
import { http, SERVER_URL } from '../../api/api'
import './Dashboard.css'

export default function Dashboard() {
  var [jobs, setJobs] = useState([])
  function getJobs() {
    http.get("/jobs").then(result => {
      setJobs(result.data.data)
      console.log(result.data.data)
    })
  }
  var [users, setUsers] = useState([])
  function getUsers() {
    http.get("/users").then(result => {
      setUsers(result.data.data)
      console.log(result.data.data)
    })
  }
  useEffect(() => {
    getJobs()
    getUsers()
  }, [])
  return (
    <div>
      <h1>Admin Dashboard</h1>
      <div className='cards'>
        <div className='card'>
          <h2>{jobs.length}</h2>
          <p>Jobs</p>
        </div>
        <div className='card'>
          <h2>{users.length}</h2>
          <p>Users</p>
        </div>
      </div>
    </div>
  )
}