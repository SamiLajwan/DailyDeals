import React, { useContext, useState, useEffect } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title'
import { toast } from 'react-toastify'
import axios from 'axios'

const Profile = () => {
  const { backendUrl, token, navigate } = useContext(ShopContext)
  const [userData, setUserData] = useState({
    name: '',
    email: ''
  })
  const [loading, setLoading] = useState(true)

  const getUserData = async () => {
    try {
      if (!token) {
        navigate('/login')
        return
      }

      const response = await axios.post(backendUrl + '/api/user/profile', {}, { headers: { token } })
      if (response.data.success) {
        setUserData(response.data.user)
      } else {
        toast.error(response.data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error('Failed to load profile')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getUserData()
  }, [token])

  if (loading) {
    return (
      <div className='border-t pt-16'>
        <div className='text-2xl pl-3'>
          <Title text1={'MY'} text2={'PROFILE'} />
        </div>
        <div className='flex justify-center items-center py-20'>
          <div className='w-8 h-8 border-4 border-gray-300 border-t-gray-600 rounded-full animate-spin'></div>
        </div>
      </div>
    )
  }

  return (
    <div className='border-t pt-16'>
      <div className='text-2xl pl-3'>
        <Title text1={'MY'} text2={'PROFILE'} />
      </div>

      <div className='max-w-md mx-auto mt-8 p-6 border rounded-lg'>
        <div className='space-y-4'>
          <div>
            <label className='block text-sm font-medium text-gray-700 mb-1'>Name</label>
            <p className='p-3 border rounded bg-gray-50'>{userData.name}</p>
          </div>
          
          <div>
            <label className='block text-sm font-medium text-gray-700 mb-1'>Email</label>
            <p className='p-3 border rounded bg-gray-50'>{userData.email}</p>
          </div>

          <div className='pt-4 space-y-2'>
            <button 
              onClick={() => navigate('/orders')}
              className='w-full bg-black text-white py-2 px-4 rounded hover:bg-gray-800'
            >
              View Orders
            </button>
            <button 
              onClick={() => navigate('/cart')}
              className='w-full border border-black text-black py-2 px-4 rounded hover:bg-gray-50'
            >
              View Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile