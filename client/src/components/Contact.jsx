import React, { useEffect } from 'react'
import Title from './Title'
import contactimg from '../assets/contactimg.jpg'
import NewsLetterBox from './NewsLetterBox'

const Contact = () => {
  useEffect(() => {
    scrollTo(0, 0)
  }, [])
  return (
    <div>
      <div className='text-center text-2xl pt-10 border-t'>
        <Title text1={'CONTACT'} text2={'US'} />
      </div>

      <div className='my-10 flex flex-col justify-center md:!flex-row gap-10 mb-28'>
        <img className='w-full h-[600px] md:max-w-[480px]' src={contactimg} alt="" />
        <div className='flex flex-col justify-center items-start gap-5'>
          <p className='font-semibold text-xl text-gray-600'>Our Store</p>
          <p className='text-gray-500'>284/438 Dwarikapuri circle, <br />Pratap nagar, sanganer, jaipur</p>
          <p className='text-gray-500'> <br /> Email: support@dailydeals.com</p>
          <p className='font-semibold text-xl text-gray-600'>Career at DailyDeals</p>
          <p className='text-gray-500'>Learn more about our teams and job openings</p>
          <button className='border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500'>Explore Jobs</button>
        </div>
      </div>

      <NewsLetterBox />
    </div>
  )
}

export default Contact