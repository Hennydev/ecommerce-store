import React from 'react'

const Success = () => {
  return (
    <div>
        <h1 className='text-3xl font-bold text-center mt-20'>Payment Successful!</h1>
        <p className='text-center mt-4 text-lg'>Thank you for your purchase. Your order has been received and is being processed.</p>
        <p className='text-center mt-2 text-lg'>You will receive an email confirmation shortly.</p>
        <p className='text-center mt-2 text-lg'>Feel free to continue shopping on our website.</p>
        <button className='block mx-auto mt-6 bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 transition-colors' onClick={() => window.location.href = '/'}>Continue Shopping</button>
    </div>
  )
}

export default Success