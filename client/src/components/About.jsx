import React from 'react'
import Title from './Title'
import aboutimg from '../assets/aboutimg.jpg'
import NewsLetterBox from './NewsLetterBox'

const About = () => {
  return (
    <div>

      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'} />
      </div>

      <div className='my-10 flex flex-col md:!flex-row gap-16'>
        <img className='w-full h-[500px] md:!max-w-[400px]' src={aboutimg} alt="about-img" />
        <div className='flex flex-col justify-center gap-6 md:!w-2/4'>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis itaque vitae voluptatem, iure esse ad quis suscipit. Saepe illo explicabo voluptatibus tempore libero distinctio, iusto ex ratione labore. Repellendus, iure. Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit quasi, quas nesciunt cumque, sint suscipit voluptatibus eveniet voluptas veritatis pariatur velit illo! Alias ullam officia recusandae nesciunt soluta dignissimos harum.</p>
          <p>Modi blanditiis necessitatibus ducimus consequuntur ipsum iusto, id ratione quia est deleniti nulla assumenda nisi sapiente qui omnis non et illum expedita!</p>
          <b className='text-gray-800'>Our Mission</b>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. A dolorum perferendis doloremque, ab nam ea quis facere veniam ullam perspiciatis consequuntur laboriosam rem provident. Praesentium, explicabo? Exercitationem voluptas quae voluptatem?</p>
        </div>
      </div>

      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>

      <div className='flex flex-col md:!flex-row text-xs mb-20'>
        <div className='border px-10 md:!px-10 py-8 sm:!py-20 flex flex-col gap-5'>
          <b>Quality Assurance: </b>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus similique expedita placeat minus voluptates culpa libero a, nisi nostrum repellat. Nobis ab rerum doloremque atque.</p>
        </div>

        <div className='border px-10 md:!px-10 py-8 sm:!py-20 flex flex-col gap-5'>
          <b>Convenience: </b>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus similique expedita placeat minus voluptates culpa libero a, nisi nostrum repellat. Nobis ab rerum doloremque.</p>
        </div>

        <div className='border px-10 md:!px-10 py-8 sm:!py-20 flex flex-col gap-5'>
          <b>Exceptional customer service: </b>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus similique expedita placeat minus voluptates culpa libero a, nisi nostrum repellat. Nobis ab rerum doloremque.</p>
        </div>
      </div>

      <NewsLetterBox />
    </div>
  )
}

export default About