import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Sidebar from './components/Sidebar'
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Dashboard from './pages/Dashboard'
import Booking from './pages/Booking'
import Rooms from './pages/Rooms'
import HotelOwner from './pages/HotelOwner'
import Customers from './pages/Customers'
// import { Navbar } from 'react-bootstrap'
import LogOut from './pages/LogOut'
import Navbars from './components/Navbars'
import Profile from './pages/Profile'
import AdminLogin from './pages/AdminLogin'


function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
       
      <Router>
      {/* <Navbars/>
        <Sidebar/> */}
        <div style={{ marginLeft: "220px", padding: "20px" }}>
         
        {/* <nav>
          <Link to="/">Dashboard</Link> 
          <Link to="/booking">Bookings</Link> 
          <Link to="/rooms">Rooms</Link>
          <Link to="/hotelowner">Hotel Owner</Link>
          <Link to="/customers">Customer</Link>
        </nav> */}
        <Routes>
<Route path='/' element={<Dashboard/>}/>
<Route path='/login' element={<AdminLogin/>}/>
<Route path='/profile' element={<Profile/>}/>
<Route path='/hotelowners' element={<HotelOwner/>}/>
<Route path='/booking' element={<Booking/>}/>
<Route path='/rooms' element={<Rooms/>}/>
<Route path='/customers' element={<Customers/>}/>
<Route path='/logout' element={<LogOut/>}/>
        </Routes>
        </div>
      </Router>
      {/* <Router>
      <Routes>
        <Route path="/" element={<Dashboard/>} />
      </Routes>
    </Router> */}
  </div>
    )
  }
export default App;
