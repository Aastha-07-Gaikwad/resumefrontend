import React, { useState } from 'react'
import { http, SERVER_URL } from "../../api/api";

export default function Login() {
  var [username, setUsername] = useState("")
  var [password, setPassword] = useState("")
  var [role, setRole] = useState('USER')
  function handleSubmit(e) {
    e.preventDefault()
    http.post('/login', { username, password }).then(result => {
      alert(result.data.message)
      var user = result.data.user
      localStorage.setItem("user", JSON.stringify(user))
      if (user.role === 'USER')
        window.location = "/user/uhome"
      else
        window.location = "/admin/dashboard"
    })
  }

  return (
    <div className="container-fluid">
      <div className="row" style={{ height: '600px' }}>
        <div className="col-sm-4 bg-info p-5">
          <img src='/login.jpg' style={{ width: '400px', height: '300px' }}></img>
          <h2 className="text-center text-light bg-dark m-4 p-3">Find a perfect job for you</h2>
        </div>
        <div className="col-sm-8">
          <h1 className="text-center">Login Here</h1>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="unm" className="form-label">Username</label>
              <input type="text" className="form-control" id="unm" name="username" value={username}
                onChange={(e) => setUsername(e.target.value)} />
            </div>
            <div className="mb-3">
              <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
              <input type="password" className="form-control" id="exampleInputPassword1" name="password" value={password}
                onChange={(e) => setPassword(e.target.value)} />
            </div>

            <button type="submit" className="btn btn-primary">Submit</button>
          </form>
        </div>
      </div>
    </div>
  )
}