import React from 'react'
import { FaShoppingCart } from "react-icons/fa";
import { useSelector } from 'react-redux';
import { NavLink } from 'react-router-dom';

const Navbar = () => {

  const {cart} = useSelector((state)=>state)

  return (
    <div className='bg-blue-400'>
       <nav className='flex justify-between items-center h-[5rem] max-w-6xl mx-auto'>
          <NavLink to="/">
             <img src="https://ecomzy.in/wp-content/uploads/2021/08/ecomzylogo-removebg-preview.png" alt="" />

          </NavLink>
             <div className='flex gap-x-6  mt-[-1rem] items-center font-medium text-slate-100 '>
                <NavLink to="/">
                  <p>Home</p>
                </NavLink>
                <NavLink to="/cart">
                  <div className='relative'>
                    <FaShoppingCart className='text-2xl' />
                    {
                      cart.length>0 &&
                      <span className='absolute -top-1 -right-2 bg-green-600 text-xs w-4 h-4 flex justify-center items-center animate-bounce rounded-full text-white'>{cart.length}</span>
                    }
                    
                  </div>
                </NavLink>
             </div>
       </nav>
    </div>
  )
}

export default Navbar