import React from 'react'
import { Link, Outlet } from 'react-router-dom'

export default function Userlayout() {

    // Replace these with your actual user data and logout logic
    const user = { username: "User" }

    const logout = () => {
        console.log("User logged out")
    }

    return (
        <div>
            <nav className="navbar navbar-expand-lg bg-body-tertiary">
                <div className="container-fluid">

                    <Link className="navbar-brand" to="/">
                        Job Matcher
                    </Link>

                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarNav"
                        aria-controls="navbarNav"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="navbarNav">

                        <ul className="navbar-nav">

                            <li className="nav-item">
                                <Link className="nav-link active" to="/user/uhome">
                                    Home
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/user/resumeup">
                                    Upload Resume
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/user/alljob">
                                    All Jobs
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/user/mjob">
                                    Matching Job
                                </Link>
                            </li>

                        </ul>

                        <form className="d-flex p-3 ms-auto">
                            <h4 className="mt-2">
                                Welcome {user.username}
                            </h4>

                            <button
                                className="btn btn-danger ms-3"
                                type="button"
                                onClick={logout}
                            >
                                Logout
                            </button>
                        </form>

                    </div>
                </div>
            </nav>

            <Outlet />
        </div>
    )
}