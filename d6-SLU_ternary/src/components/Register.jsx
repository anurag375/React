import React, { useState } from 'react'

const Register = ({ setToggle, setUsers }) => {
    
    const [formData, setFormData] = useState({
        name: "anu",
        email: "anu@gmail.com",
        password: "12345",
        image: "https://tse1.explicit.bing.net/th/id/OIP.RmJNMfDVzxXD3O6D1cAJBAHaKB?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"

        // "https://images.pexels.com/photos/4917824/pexels-photo-4917824.jpeg?cs=srgb&dl=pexels-cottonbro-4917824.jpg&fm=jpg"
    });
    
    // STATE Lifting:
    // *U* we moved below to till parent (App) and passed to it as a 'prop' above 
    // const [users, setusers] = useState([]);
    // console.log(users);
    

    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData({...formData, [name]: value});
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);   // it will NOT print accurately, with async tasks => keep it outside & above (~ line 12)
        
        // setusers([...users, formData]);
        setUsers(prev => [...prev, formData]);
        
        setFormData({   // 4>
            name: "",
            email: "",
            password: "",
            // image: "https://i.pinimg.com/736x/e1/d5/c1/e1d5c1edcd5643b26325204820801fa8.jpg"
            image: "https://www.dpzone.in/wp-content/uploads/1/Half-Face-Girl-DP-for-WhatsApp-03.jpg"
        });
    }

  return (
    <div className='bg-white w-90 p-6 rounded-xl flex flex-col gap-4'>
      <form onSubmit={handleSubmit} className='flex flex-col gap-4' action="">
        <h2>Register</h2>
        <input 
            name='name'    // 1>
            value={formData.name}    // 2>   **U** 2-way binding (React can send to input)
            required    // 3>
            onChange={handleChange} 
            type='text'
            className='p-2 border border-gray-400 rounded' type="text" placeholder='Name' />
        <input 
            name='email'
            value={formData.email}
            required
            onChange={handleChange} 
            type='text'
            className='p-2 border border-gray-400 rounded' type="text" placeholder='Email' />
        <input 
            name='password'
            value={formData.password}
            required
            onChange={handleChange} 
            type='password'
            className='p-2 border border-gray-400 rounded' type="password" placeholder='Password' />
        <input 
            name='image'
            value={formData.image}
            required
            onChange={handleChange} 
            type='url'
            className='p-2 border border-gray-400 rounded' type="password" placeholder='Image' />
        <button onClick={() => handleSubmit} className='bg-blue-600 text-white p-2 rounded   cursor-pointer' type="submit">Register</button>
      </form>

      <p>Already have an account? 
        {/* <a className='text-blue-600 cursor-pointer' href="/login">Login here</a> */}
        <span 
            onClick={() => setToggle((prev) => !prev)} 
            className='text-blue-600 cursor-pointer'>
            Login here
        </span>
    </p>
    </div>
  )
}

export default Register
