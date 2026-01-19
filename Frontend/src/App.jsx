import React from 'react'
import { Route, Routes } from 'react-router-dom'
import LoginPage from './Pages/LoginPage'
import Registerpage from './Pages/Registerpage'
import UserHome from './Pages/UserHome'
import TicketDetails from './Pages/TicketDetails'
import AdminHome from './Pages/AdminHome'
import AdminLogin from './Pages/AdminLogin'
import AdminDashboard from './Pages/AdminDashboard'



const App = () => {
  return (
    <div>
      < Routes>
        < Route element={< LoginPage />} path='/Login' ></Route>
        < Route element={< Registerpage />} path='/Register' ></Route>
        < Route element={< UserHome />} path='/' ></Route>
        <Route element={< TicketDetails />} path='/Ticketdetails'></Route>
        < Route element={< AdminLogin />} path='/Adminlogin' ></Route>


        <Route element={<AdminHome />} path='/Admin'></Route>
        <Route element={< AdminDashboard />} path='/Admindashboard' ></Route>

      </Routes>
    </div>
  )
}

export default App