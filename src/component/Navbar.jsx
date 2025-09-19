import React from 'react'
import {Link} from 'react-router-dom'

const Navbar = () => {
  return (
   <nav className=' flex items-center justify-around fixed top-0 w-[100%] h-[70px] bg-blue-950 text-white px-3 lg:text-2xl sm:text-lg md:text-xl  py-2 gap-7 '>
    <div className='font-bold text-2xl sm:text-md  hover:text-blue-300 duration-300'>
        REACT REDUX SHOPPING CART
    </div>
    <div className='flex  items-center justify-between gap-[50px]  '>
        <Link to='/' className=' hover:text-blue-300 hover:font-bold duration-300'>Home</Link>
        <Link to='/cart' className=' hover:text-blue-300 hover:font-bold duration-300'>Cart</Link>
    </div>
   </nav>
  )
}

export default Navbar
