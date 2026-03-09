import React from 'react'

const NewsLetterBox = () => {

  const onClickHandler = (event) => {
    event.preventDefault();
  }

  return (
    <div className='text-center mb-10'>
      <p className='text-2xl font-medium text-gray-800'>Subscribe now & get 20% off</p>
      <p className='text-gray-400 mt-3'>
        Be the first to know about exclusive deals, new arrivals, and insider-only discounts. Join our newsletter today!
      </p>

      <form className='w-full sm:!w-1/2 flex item-center m-auto gap-3 !my-6 border pl-3' onSubmit={onClickHandler}>
        <input className='w-full sm:!flex-1 outline-none' type="email" placeholder='Enter you email' />
        <button className='bg-black text-white text-xs px-10 py-4 font-semibold' type='submit'>SUBSCRIBE</button>
      </form>
    </div>
  )
}

export default NewsLetterBox;