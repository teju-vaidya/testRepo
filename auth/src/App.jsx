import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter ,Route,Routes} from 'react-router-dom'
import { Register } from './pages/register'
import { Login } from './pages/login'

function App() {
 

  return (
    <BrowserRouter>
       <>
         <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<h1>Welcome To Dashboard</h1>}/>
          <Route path="/register" element={<Register />}/>
         </Routes>
       </>
    </BrowserRouter>
  )
}

export default App
