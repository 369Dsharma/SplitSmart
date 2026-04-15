import Link from 'next/link'
import React from 'react'

const NotFound = () => {
  return (
    <div className='flex flex-col items-center justify-center min-h-screen px-4'>
        <h1 className='text-6xl font-bold gradient-title mb-4'>404</h1>
        <h2 className='text-2xl font-semibold mb-4'>Page Not Found</h2>

        <Link href="/" className='font-bold text-blue-500 underline'>Return Home</Link>
    </div>
  )
}

export default NotFound