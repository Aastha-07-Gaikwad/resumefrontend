import React from "react";
import "./AdminLayout.css";
import { Link, Outlet } from "react-router-dom";

export default function AdminLayout() {
    function logout()
    {
        localStorage.removeItem("user");
        window.location="/";
    }

    return (
        <div className='containerbx'>
            <div className='sidebar'>
                <ul>
                    <li>
                        <Link to="/admin/dashboard">Dashboard</Link>
                    </li>
                    <li>
                        <Link to="/admin/managejob">Manage Jobs</Link>
                    </li>
                    <li>
                        <Link to="/admin/managejobs">Manage Job Seekers</Link>
                    </li>
                    <li>
                        <button type="button" className="btn btn-danger" onClick={logout}>Logout</button>
                    </li>
                </ul>
            </div>
            <div className='main'>

                <Outlet/>
            </div>
        </div>
    )
}