

import React from "react"
import Navba from "./components/navbar"

import { BrowserRouter,Routes, Route } from "react-router-dom"
import HomePage from  './Pages/homePage'
import Menu from "./Pages/Menu"
import CardDetail from './Pages/cardDetail'

const App = () => {
  return (
    <BrowserRouter>
      <Navba />
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/menu' element={<Menu />} />
       <Route path='/order/:id' element={<CardDetail />} />
       
      </Routes>
    </BrowserRouter>
  )
}

export default App