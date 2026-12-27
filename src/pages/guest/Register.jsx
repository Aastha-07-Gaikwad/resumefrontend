import React, { useState } from 'react'
import { http, SERVER_URL } from "../../api/api";

export default function Register() {
  var [username, setUsername] = useState("")
  var [password, setPassword] = useState("")
  var [role, setRole] = useState('USER')
  function handleSubmit(e) {
    e.preventDefault()
    http.post('/register', { username, password, role }).then(result => {
      alert(result.data.message)
    })
  }

  return (
    <div className="container-fluid">
      <div className="row" style={{ height: '600px' }}>
        <div className="col-sm-4 bg-info p-5">
          <img src='/register.jpg' style={{ width: '400px', height: '300px' }}></img>
          <h2 className="text-center text-light bg-dark m-4 p-3">Find a perfect job for you</h2>
        </div>
        <div className="col-sm-8">
          <h1 className="text-center">Register Here</h1>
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