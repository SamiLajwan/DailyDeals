import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import { IoSearchSharp } from "react-icons/io5";
import { RxCross2 } from "react-icons/rx";  
import {useLocation} from "react-router-dom";


const Search = () => {

    const {search, setSearch, showSearch, setShowSearch} = useContext(ShopContext);
    const [searchVisible, setSearchVisible] = useState(false);

    const location = useLocation();

    useEffect(()=>{
      if(location.pathname.includes('/collection')){
        setSearchVisible(true);
      }
      else{
        setSearchVisible(false);
      }

    }, [location]);
    
    

  return showSearch && searchVisible ? (
    <div className='border-t border-b bg-gray-50 text-center'>
        <div className='inline-flex justify-center items-center border border-gray-400 px-5 py-2 mx-3 my-4 rounded-full w-3/4 sm:!w-1/2'>
          <input value={search} onChange={(e)=>setSearch(e.target.value)} className='flex-1 outline-none bg-inherit text-sm' type="text" placeholder='Search'/>
          <IoSearchSharp className='text-xl cursor-pointer' />
        </div>
        <RxCross2 onClick={()=>setShowSearch(false)} className='inline cursor-pointer text-lg' />
    </div>
  ) : null
}

export default Search