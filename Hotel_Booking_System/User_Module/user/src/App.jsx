import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter as Router, Routes , Route } from 'react-router-dom'
import UserRegister from './components/UserRegister'
import LoginPage from './components/LoginPage'
import Home from './components/Home'
// import { Navbar } from 'react-bootstrap'
// import { BrowserRouter } from 'react-router-dom'

function App() {
  

  return (
    <div>
      <Router>
      <Routes>
        <Route path="/" element={<UserRegister />} />
        <Route path="/login" element={<LoginPage/>} /> 
        <Route path="/home" element={<Home/>} />  
      </Routes>
    </Router>
    {/* <Navbar/> */}
    </div>
  )
}

export default App
