import React from 'react'
import Banner from './components/banner/Banner'
import Header from './components/header/Header'
import { Route, Routes } from 'react-router-dom'
import Item from './components/item/Item'

const App = () => {
  return (
    <div>
      <Header/>
      <Routes>
     <Route path='/' element={<Banner/>}/>

        <Route path='/item' element={<Item/>}/>
      </Routes>
      
    </div>
  )
}

export default App
