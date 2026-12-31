import React, { useState } from 'react'
import Login from './components/Login'
import Register from './components/Register'
import Usercard from './components/Usercard'

const App = () => {

  const [toggle, setToggle] = useState(true);

  const [users, setUsers] = useState([]); // taken from Register component

  return (

    <div className='bg-gray-300 h-screen    '>

      {/* 1>   ADD this ABOVE as well (in place of m-4) => flex justify-center items-center*/}
      {/* {(toggle) ? <Login setToggle={setToggle} /> : <Register setToggle={setToggle}    setUsers={setUsers} />} */}

      {/* 2> */}
      <Register setToggle={setToggle} setUsers={setUsers} />

      <div className='flex gap-4'>
        {
          users.map((elem) => {
            return <Usercard user={elem} />
          })
        }
      </div>

    </div>
  )
}

export default App
