import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Home from './pages/guest/Home'
import Register from './pages/guest/Register'
import Login from './pages/guest/Login'
import Aboutus from './pages/guest/Aboutus'
import UHome from './pages/user/UHome'
import ResumeUpload from './pages/user/ResumeUpload'
import AllJobs from './pages/user/AllJobs'
import MatchingJobs from './pages/user/MatchingJobs'
import Dashboard from './pages/admin/Dashboard'
import ManageJob from './pages/admin/ManageJob'
import Managejobseeker from './pages/admin/Managejobseeker'
import UserLayout from './layout/UserLayout'
import AdminLayout from './layout/AdminLayout'
import GuestLayout from './layout/GuestLayout'
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <Routes>
        <Route path='' element={<GuestLayout />}>
          <Route index element={<Home />}></Route>
          <Route path='reg' element={<Register />}></Route>
          <Route path='log' element={<Login />}></Route>
          <Route path='about' element={<Aboutus />}></Route>
        </Route>

        <Route path='user' element={<UserLayout />}>
          <Route path="uhome" element={<UHome />}></Route>
          <Route path='resumeup' element={<ResumeUpload />}></Route>
          <Route path='alljob' element={<AllJobs />}></Route>
          <Route path='mjob' element={<MatchingJobs />}></Route>
        </Route>

        <Route path='admin' element={<AdminLayout />}>

          <Route path="dashboard" element={<Dashboard />}></Route>
          <Route path='managejob' element={<ManageJob />}></Route>
          <Route path='managejobs' element={<Managejobseeker />}></Route>

        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App