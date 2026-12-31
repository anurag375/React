import React from 'react'

// NO functionality yet, JUST FOR DISPLAY

const Login = ({ setToggle }) => {
  return (
    <div className='bg-white w-90 p-6 rounded-xl flex flex-col gap-4'>
      <form className='flex flex-col gap-4' action="">
        <h2>Login</h2>
        <input className='p-2 border border-gray-400 rounded' type="text" placeholder='Email' />
        <input className='p-2 border border-gray-400 rounded' type="password" placeholder='Password' />
        <button className='bg-blue-600 text-white p-2 rounded' type="submit">Login</button>
      </form>

      <p>Didn't have an account? 
        {/* <a className='text-blue-600 cursor-pointer' href="/register">Register here</a> */}
        <span 
          onClick={() => setToggle((prev) => !prev)} 
          className='text-blue-600 cursor-pointer'>
            Register here
        </span>
      </p>
    </div>
  )
}

export default Login
