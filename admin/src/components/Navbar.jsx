import React from 'react'
import logo from "../assets/ddlogo1.png"

const Navbar = ({setToken}) => {
  return (
    <div className='flex item-center py-2 px-[4%] justify-between'>
        <img className='w-[max(18%,90px)] h-[28px] pt-2' src={logo} alt="logo " />
        <button onClick={()=>setToken('')} className='bg-gray-600 text-white px-5 py-2 sm:px-7 sm:py-2 rounded-full text-xs sm:text-sm cursor-pointer'>Logout</button>
    </div>
  )
}

export default Navbar