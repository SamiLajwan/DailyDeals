import React from 'react'
import { NavLink } from 'react-router-dom'
import { CgAdd } from "react-icons/cg";
import { LuCalendarCheck } from "react-icons/lu";

const Sidebar = () => {
  return (
    <div className='w-[18%] min-h-screen border-r-1 border-gray-400'>
        <div className='flex flex-col gap-4 pt-6 pl-[20%] text-[15px]'>
            <NavLink className='flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l ' to="/add">
            <CgAdd className='text-4xl' />
            <p className='hidden md:block'>Add Items</p>
            </NavLink>

            <NavLink className='flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l ' to="/list">
            <LuCalendarCheck className='text-4xl' />
            <p className='hidden md:block'>List Items</p>
            </NavLink>

            <NavLink className='flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l ' to="/orders">
            <LuCalendarCheck className='text-4xl' />
            <p className='hidden md:block'>Orders</p>
            </NavLink>
        </div>
    </div>
  )
}

export default Sidebar