import React from 'react'
import { ThemeContext } from '../context/ThemeContext'
import { useContext } from 'react'
import { FaBars } from "react-icons/fa6";
import { IoIosArrowForward } from "react-icons/io";
import { IoSunnyOutline } from "react-icons/io5";
import { MdArrowDownward, MdKeyboardArrowDown } from "react-icons/md";
import { FaRegMoon } from "react-icons/fa";
import { useLocation } from 'react-router-dom';

const Navbar = () => {

  const location = useLocation();
  const pageName =
    location.pathname === '/'
      ? "Users"
      : location.pathname.includes('/user/')
        ? "User Details"
        : location.pathname === '/dashboard'
        ? "Dashboard"
        : location.pathname === '/analytics'
        ? "Analytics"
        : location.pathname === '/products'
        ? "Products"
        : location.pathname === '/settings'
        ? "Settings" : '';
         

  const { theme, setTheme } = useContext(ThemeContext);
  // const darkMode = theme === "dark";

  return (
    <div className={`h-16 w-full flex justify-between px-8 items-center shadow-md font-medium 
      ${theme === "dark"
        ? "bg-[#18377b] text-gray-200"
        : "bg-white text-gray-600"
      }`}
    >
      <div className='flex gap-8 items-center'>
        <FaBars className='text-xl' />

        <div className='flex items-center gap-2'>
          <IoIosArrowForward />
          <h1
            className={`font-semibold 
            ${theme === 'dark'
                ? 'text-blue-400'
                : 'text-blue-700'}`}>
            {pageName}
          </h1>
        </div>
      </div>

      <div className='flex items-center gap-3'>
        <h1 className='text-[22px] transition-all ease-in-out duration-500'>
          {theme === 'dark' ? <IoSunnyOutline /> : <FaRegMoon />}
        </h1>

        <div onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          className={`h-6 w-12 rounded-2xl mr-4 cursor-pointer p-[px] 
          ${theme === 'dark' ? 'bg-blue-600' : 'bg-gray-300'}`}>

          <div
            className={`h-6 w-6 bg-white rounded-full border-blue-600 border-2 transition-all duration-300 ease-in-out
               ${theme === 'dark' ? 'translate-x-full' : ''}`}>
          </div>

        </div>

        <div className='flex gap-3 items-center'>
          <div className='h-8 w-8 rounded-full overflow-hidden'>
            <img src="https://i.pinimg.com/736x/7e/46/c6/7e46c6d2798eff446b365c5246f4c9ca.jpg" alt="" />
          </div>

          <h1 className='flex items-center gap-1'>
            Admin <MdKeyboardArrowDown className='text-xl' />
          </h1>

        </div>
      </div>


    </div>
  )
}

export default Navbar
