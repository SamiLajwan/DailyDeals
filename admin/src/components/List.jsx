import React, { useEffect, useState } from 'react'
import { backendUrl, currency } from '../App'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const List = ({token}) => {

  const [list, setList] = useState([])
  const navigate = useNavigate()

  const fetchList = async()=>{
    try {
      const response = await axios.get(backendUrl + "/api/product/list")
      if(response.data.success){
        console.log(response.data)
        setList(response.data.products);
      }else{
        toast.error(response.data.message)
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message)
    }
  }

  const removeProduct = async(id) =>{
    try {
      const response = await axios.post(backendUrl + "/api/product/remove", {id}, {headers:{token}})
    if(response.data.success){
      toast.success(response.data.message)
      await fetchList();
    }else{
      toast.error(response.data.message)
    }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  }

  useEffect(()=>{
    fetchList()
  },[])

  
  return (
    <>
      <p>All Product List</p>
      <div>
        {/* ---------List table title---------- */}
        <div className='hidden md:grid grid-cols-[1fr_4fr_1fr_1fr_1fr] items-center py-1 px-2 border bg-gray-300 text-sm mb-2'>
          <b>Image</b>
          <b>Name</b>
          <b className='text-center'>Category</b>
          <b className='text-center'>Price</b>
          <b className='text-center'>Actions</b>
        </div>

        {/* --------------List product---------------- */}
        
        {
          list.map((item, index)=>(
            <div className='grid grid-cols-[1fr_3fr_1fr] md:grid-cols-[1fr_4fr_1fr_1fr_1fr] items-center gap-2 py-1 px-2 border border-gray-300 shadow text-sm mb-2' key={index}>
              <img className='w-15' src={item.image[0]} alt="" />
              <p>{item.name}</p>
              <p className='text-center'>{item.category}</p>
              <p className='text-center'>{currency}{item.price}</p>
              <div className='text-right md:text-center flex gap-2 justify-center'>
                <button onClick={()=>navigate(`/edit/${item._id}`)} className='bg-blue-500 text-white px-2 py-1 text-xs rounded hover:bg-blue-600'>Edit</button>
                <button onClick={()=>removeProduct(item._id)} className='bg-red-500 text-white px-2 py-1 text-xs rounded hover:bg-red-600'>Delete</button>
              </div>
            </div>
          ))
        }
      </div>
    </>
  )
}

export default List