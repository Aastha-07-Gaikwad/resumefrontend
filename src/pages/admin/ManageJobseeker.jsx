import React, { useEffect, useState } from 'react'
import { http, SERVER_URL } from '../../api/api'

export default function Managejobseeker() {
  var [users, setUsers] = useState([])

  function getUsers() {
    http.get("/users").then(result => {
      setUsers(result.data.data)
      console.log(result.data.data)
    })
  }

  useEffect(() => {
    getUsers()
  }, [])

  return (
    <div className='container'>
      <h1>Manage Job Seekers</h1>
      <table className='table table-bordered'>
        <thead>
          <tr>
            <th>Username</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          {
            users.map((u) => {
              return <tr>
                <td>{u.username}</td>
                <td>{u.role}</td>
              </tr>
            })
          }
        </tbody>
      </table>
    </div>
  )
}