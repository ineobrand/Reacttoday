import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Header from './Header.jsx'
import Home from './Home.jsx'
import About from './About.jsx'
import Contact from './Contact.jsx'
import Footer from './Footer.jsx'
import Fetch from './Fetch.jsx'
import Day4 from './Day4.jsx'
import Dashboard from './Dashboard.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Header/>
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/about' element={<About/>} />
      <Route path='/contact' element={<Contact/>} />
      <Route path='/register' element={<Day4/>} />
      <Route path='/dashboard' element={<Dashboard/>} />
       <Route path='/fetch' element={<Fetch/>} />
    </Routes>
    <Footer/>
    </BrowserRouter>
   </StrictMode>,
)
