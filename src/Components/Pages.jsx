import React from 'react'
import { Routes, Route } from 'react-router-dom'
import ReactDOM from 'react-dom/client'
import Header from '../Components/Header/Header'
import Home from '../Components/Page1/Home'
import About from '../Components/Page2/About'
import Footer from '../Components/Footer/Footer'

const App = () => {
  return (
    <>
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/about" element={<About/>} />
    </Routes>
    <Header/>
    <Footer/>
    </> 
  )
}

export default App