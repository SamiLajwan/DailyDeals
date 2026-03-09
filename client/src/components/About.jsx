import React, { useEffect } from 'react'
import Title from './Title'
import aboutimg from '../assets/aboutimg.jpg'
import NewsLetterBox from './NewsLetterBox'

const About = () => {
  useEffect(() => {
    scrollTo(0, 0)
  }, {})
  return (
    <div>

      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'} />
      </div>

      <div className='my-10 flex flex-col md:!flex-row gap-16'>
        <img className='w-full h-[500px] md:!max-w-[400px]' src={aboutimg} alt="about-img" />
        <div className='flex flex-col justify-center gap-6 md:!w-2/4'>
          <p>
            At DailyDeals, we believe online shopping should be simple, secure, and satisfying.
            Our store offers a curated selection of top-quality products at competitive prices,
            catering to all your everyday needs. With a customer-first approach and seamless user experience,
            we’ve served thousands of happy customers across the country.
          </p>
          <p>
            From fashion to electronics, home essentials to lifestyle products — everything we offer is backed by reliable
            service and fast shipping. Whether you're shopping for yourself or searching for the perfect gift,
            DailyDeals makes your journey smooth and enjoyable.
          </p>
          <b className='text-gray-800'>Our Mission</b>
          <p>
            Our mission is to empower customers by making quality products accessible at the click of a button.
            We aim to deliver value, trust, and satisfaction with every purchase, building long-term relationships
            through transparency, innovation, and care.
          </p>
        </div>
      </div>

      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>

      <div className='flex flex-col md:!flex-row text-xs mb-20'>
        <div className='border px-10 md:!px-10 py-8 sm:!py-20 flex flex-col gap-5'>
          <b>Quality Assurance: </b>
          <p className='text-gray-600'>
            We carefully vet each product to ensure it meets the highest standards of quality and reliability.
            What you see is exactly what you get — no compromises.
          </p>
        </div>

        <div className='border px-10 md:!px-10 py-8 sm:!py-20 flex flex-col gap-5'>
          <b>Convenience: </b>
          <p className='text-gray-600'>
            Shop from the comfort of your home with an intuitive interface, multiple payment options,
            and lightning-fast delivery. Convenience is at the core of our platform.
          </p>

        </div>

        <div className='border px-10 md:!px-10 py-8 sm:!py-20 flex flex-col gap-5'>
          <b>Exceptional customer service: </b>
          <p className='text-gray-600'>
            Our dedicated support team is always here to assist you — before, during, and after your purchase.
            We value your time and strive to resolve every issue promptly.
          </p>
        </div>
      </div>

      <NewsLetterBox />
    </div>
  )
}

export default About