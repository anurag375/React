import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Usercard from './components/Usercard'
import Form from './components/Form';


const App = () => {
  let [toggle, setToggle] = useState(false);
  
  let [users, setUser] = useState([]);
  console.log(users);
  

  return (
    <div className='m-2'>
      <Navbar setToggle={setToggle} />
      <div className='flex'>
        {
          (toggle) ? 
          users.map((ele) => {
            return <Usercard user={ele} /> 
          })

          : <Form setToggle={setToggle} setUsers={setUser} />
        }
        {/* <Usercard /> */}
      </div>
    </div>
  )
}

export default App
