import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  return (
    <div className='flex font-[font2] items-center justify-center gap-4 mb-5 '>
       <div className='border-3 hover:border-green-500 hover:text-green-500 cursor-pointer border-white rounded-full px-10 uppercase'>
        <Link to='/projects' className='text-[4vw]  '>Projects</Link>
       </div>
       <div className=' border-3 border-white hover:border-green-500 hover:text-green-500 cursor-pointer rounded-full px-10 uppercase'>
        <Link className='text-[4vw]  ' to='/agence'>Agence</Link>
       </div>
    </div>
  )
}

export default HomeBottomText