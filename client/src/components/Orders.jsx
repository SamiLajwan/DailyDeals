import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title';
import { toast } from 'react-toastify';
import axios from "axios"

const Orders = () => {

  const { backendUrl, token, currency } = useContext(ShopContext);
  const [orderData, setOrderData] = useState([])
  const [loading, setLoading] = useState(true)

  const loadOrderData = async() =>{
    try {
      setLoading(true);
      if(!token){
        toast.error('Please login to view orders');
        setLoading(false);
        return null;
      }

      const response = await axios.post(backendUrl + '/api/order/userorders', {}, {headers:{token}})
      
      if(response.data.success){
        let allOrderItem = [];
        response.data.orders.map((order)=>{
          order.items.map((item)=>{
              item['status'] = order.status
              item['payment'] = order.payment
              item['paymentMethod'] = order.paymentMethod
              item['date'] = order.date
              item['orderId'] = order._id
              allOrderItem.push(item);
          })
        })
        setOrderData(allOrderItem.reverse())
      } else {
        toast.error(response.data.message || 'Failed to load orders');
      }

    } catch (error) {
      console.log(error);
      toast.error('Failed to load orders. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  const cancelOrder = async (orderId) => {
    try {
      console.log('Cancelling order:', orderId);
      const response = await axios.post(backendUrl + '/api/order/cancel', { orderId }, { headers: { token } });
      console.log('Cancel response:', response.data);
      if (response.data.success) {
        toast.success('Order cancelled successfully');
        loadOrderData();
      } else {
        toast.error(response.data.message || 'Failed to cancel order');
      }
    } catch (error) {
      console.log('Cancel error:', error);
      toast.error('Failed to cancel order');
    }
  }

  useEffect(()=>{
    loadOrderData()
  },[token])

  return (
    <div className='border-t pt-16'>
      <div className='text-2xl pl-3'>
        <Title text1={'MY'} text2={'ORDERS'} />
      </div>

      <div>
        {loading ? (
          <div className='flex justify-center items-center py-20'>
            <div className='w-8 h-8 border-4 border-gray-300 border-t-gray-600 rounded-full animate-spin'></div>
          </div>
        ) : orderData.length === 0 ? (
          <div className='text-center py-20'>
            <p className='text-gray-500 text-lg'>No orders found</p>
            <p className='text-gray-400 mt-2'>Start shopping to see your orders here</p>
          </div>
        ) : (
          orderData.map((item, index) => (
            <div key={index} className='py-4 border-t border-b text-gray-700 flex flex-col md:!flex-row md:!items-center md:!justify-between gap-4'>
              <div className='flex items-start gap-6 text-sm'>
                <img className='w-16 sm:!w-20' src={item.image[0]} alt="" />
                <div>
                  <p className='sm:!text-base font-medium'>{item.name}</p>
                   <div className='flex items-center gap-3 mt-1 text-base text-gray-700 '>
                    <p>{currency}{item.price}</p>
                    <p>Quantity: {item.quantity}</p>
                    <p>Size: {item.size}</p>
                  </div>
                  <p className='mt-1'>Date: <span className='text-gray-400'>{new Date(item.date).toDateString()}</span></p>
                  <p className='mt-1'>Payment: <span className='text-gray-400'>{item.paymentMethod}</span></p>
                </div>
              </div>

              <div className='md:!w-1/2 flex justify-between'>
                <div className='flex items-center gap-2'>
                  <p className={`min-w-2 h-2 rounded-full ${item.status === 'Cancelled' ? 'bg-red-500' : item.status === 'Delivered' ? 'bg-green-500' : 'bg-yellow-500'}`}></p>
                  <p className='text-sm md:!text-base'>{item.status}</p>
                </div>
                <div className='flex gap-2'>
                  <button onClick={loadOrderData} className='border px-4 py-2 text-sm font-medium rounded-sm'>Track order</button>
                  <button 
                    onClick={() => cancelOrder(item.orderId)} 
                    className='bg-red-500 text-white px-4 py-2 text-sm font-medium rounded-sm hover:bg-red-600'
                    disabled={item.status === 'Cancelled' || item.status === 'Delivered'}
                  >
                    {item.status === 'Cancelled' ? 'Cancelled' : item.status === 'Delivered' ? 'Delivered' : 'Cancel'}
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Orders