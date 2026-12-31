import React from 'react'
import logo from '../assets/img.jpg'

const Usercard = ({ user }) => {
  return (
    <div className='border-2 flex flex-col gap-4 m-4 p-2 bg-gray-200'>
      <div className='h-40 w-40 '>
        <img className='h-full w-full rounded-xl' 
        // src={logo} 
        src={user.image} 
        alt="" />
      </div>
      <div>
        <h1>Name: {user.name}</h1>
        <p>Email: {user.email}</p>
        <p>Contact: {user.mobile}</p>
      </div>
      <div className='flex justify-between'>
        <button className='bg-blue-600 text-white p-2 rounded'>Update</button>
        <button className='bg-red-600 text-white p-2 rounded'>Delete</button>
      </div>
    </div>
  )
}

export default Usercard
