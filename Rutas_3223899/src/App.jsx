import React from 'react'
import './app.css'
import { Routes, Route } from 'react-router-dom'

import Header from './Components/Header/Header'
import Navbar from './Components/Navbar/Navbar'
import Footer from './Components/Footer/Footer'

import Home from './Pages/Home'
import Contact from './Pages/Contact'
import Products from './Pages/Products'

import Male from './Pages/Male'
import Female from './Pages/Female'

const App = () => {
  return (
    <>
      <Header/>
      <Navbar/>

      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/products' element={<Products/>}/>
        <Route path='/products/male' element={<Male/>}/>
        <Route path='/products/female' element={<Female/>}/>
      </Routes>

      <Footer/>
    </>
  )
}

export default App
