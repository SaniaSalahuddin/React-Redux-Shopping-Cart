import { useEffect, useState } from 'react'
import Navbar from './component/Navbar'

import { Routes,Route } from 'react-router-dom'
import Cart from './pages/Cart/page'
import Home from './pages/Home/page'
import { useLocation } from 'react-router-dom'


function App() {
  const location=useLocation();
  useEffect(()=>{

    if(location.pathname=='/'){
      document.body.style.backgroundColor='white'
    }
    if(location.pathname=='/cart'){
      document.body.style.backgroundColor='#00020f'
    }
  },[location])

  return (
    <>
    <Navbar/>
   <Routes>
    <Route exact path='/' element={<Home/>}/>
    <Route exact path='/cart' element={<Cart/>}/>
   </Routes>
    
       
    </>
  )
}

export default App
