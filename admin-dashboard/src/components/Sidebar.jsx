import React from 'react'
import { FaUsers } from 'react-icons/fa'
import { MdDashboard } from "react-icons/md";
import { IoSettingsSharp } from "react-icons/io5";
import { IoMdAnalytics } from "react-icons/io";
import { FaBoxOpen } from "react-icons/fa";
import { MdLogout } from "react-icons/md";
import { ThemeContext } from '../context/ThemeContext';
import { useContext } from 'react';
import { RxDashboard } from "react-icons/rx";
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={`w-64 p-4 h-screen relative
    ${theme === "dark"
        ? "bg-blue-950 text-white"
        : "bg-[#405189] text-white"
      }`}
    >
      <div className="flex items-center gap-3">

        <RxDashboard className="text-3xl text-blue-400" />

        <div>
          <h1 className="text-xl font-semibold">
            UserDash
          </h1>

          <p className="text-sm text-gray-400">
            Admin Panel
          </p>
        </div>

      </div>

      <div className='mt-10 text-[18px] flex flex-col gap-2 cursor-pointer'>

        <NavLink
          to='/'
          end
          className={({ isActive }) => {
            return ` px-3 py-2 rounded flex items-center gap-3

          ${isActive
                ? "bg-blue-500 text-white"
                : theme === "dark"
                  ? "text-gray-300 hover:bg-blue-800"
                  : "text-gray-900 hover:bg-gray-200"
              }`
          }
          }>
          <FaUsers className="text-xl" />
          Users
        </NavLink>

        <NavLink
          to='/dashboard'
          end
          className={({ isActive }) =>
            ` px-3 py-2 rounded flex items-center gap-3

          ${isActive
              ? "bg-blue-500 text-white"
              : theme === "dark"
                ? "text-gray-300 hover:bg-blue-800"
                : "text-gray-900 hover:bg-gray-200"
            }`
          }>

          <MdDashboard className="text-xl" />
          Dashboard

        </NavLink>

        <NavLink
          to='/analytics'
          end
          className={({ isActive }) =>
            ` px-3 py-2 rounded flex items-center gap-3

          ${isActive
              ? "bg-blue-500 text-white"
              : theme === "dark"
                ? "text-gray-300 hover:bg-blue-800"
                : "text-gray-900 hover:bg-gray-200"
            }`
          }>

          <IoMdAnalytics className="text-xl" />
          Analytics
        </NavLink>

        <NavLink
          to='/products'
          className={({ isActive }) =>
            ` px-3 py-2 rounded flex items-center gap-3

          ${isActive
              ? "bg-blue-500 text-white"
              : theme === "dark"
                ? "text-gray-300 hover:bg-blue-800"
                : "text-gray-900 hover:bg-gray-200"
            }`
          }>
          <FaBoxOpen className="text-xl" />
          Products
        </NavLink>

        <NavLink
          to='/settings'
          className={({ isActive }) =>
            ` px-3 py-2 rounded flex items-center gap-3

          ${isActive
              ? "bg-blue-500 text-white"
              : theme === "dark"
                ? "text-gray-300 hover:bg-blue-800"
                : "text-gray-900 hover:bg-gray-200"
            }`
          }>
          <IoSettingsSharp className="text-xl" />
          Settings
        </NavLink>

      </div>

      <div className='absolute bottom-5 px-3 py-2 flex items-center'>
        <h3 className={`text-[18px] px-3 py-2 hover:bg-blue-800 rounded flex items-center gap-3 cursor-pointer
          ${
             theme === "dark"
                ? "text-gray-300 hover:bg-blue-800"
                : "text-gray-950 hover:bg-gray-200"
            }
          }
          `}>
          <MdLogout className="text-xl" />
          LogOut
        </h3>
      </div>

    </div>


  )
}

export default Sidebar
