import React from 'react'
import BlogImage from "./assets/Blog Image.png"
import UserImage from "./assets/userpic.png"
const App = () => {
  return (
    <div className='w-auto h-screen flex items-center justify-center  bg-yellow-300'>
      <div className='w-96 h-auto bg-white p-6 rounded-2xl border shadow-[8px_8px]'>
      <img className="mb-6" src={BlogImage} alt="Blog Image" />
      <div>
        <div className='mb-3'>
          <span className='px-3 py-1 bg-yellow-300 font-bold rounded-sm text-sm'>Learning</span>
        </div>
          <span className='text-sm'>Published 21 Dec 2023</span>
          <h1 className='text-yellow-300 font-bold my-3 text-2xl cursor-pointer'>HTML & CSS foundations</h1>
        <div className='mb-6'>
          <p>
            These languages are the backbone of every website, defining structure, content, and presentation.
          </p>
        </div>
      </div>
      <div className='inline-flex gap-1.5 items-center '>
        <img src={UserImage} alt="User Image" />
        <span className='text-sm font-bold'>Greg Hooper</span>
      </div>
      </div>
    </div>
  )
}

export default App