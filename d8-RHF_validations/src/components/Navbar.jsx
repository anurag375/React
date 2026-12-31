import React, { useState } from "react";
import logo from "../assets/img.jpg";

const Navbar = ({setToggle}) => {

  // let [toggle, setToggle] = useState(false); // MOVED for state lifting
  
  return (
    <div className="p-4 flex rounded items-center bg-black justify-between text-white">
      <div>
        <img
          className="rounded-full"
          width={35}
        //   src="https://static.vecteezy.com/system/resources/previews/000/439/863/non_2x/vector-users-icon.jpg"
          src={logo}
          alt=""
        />
      </div>
      <div className="flex gap-6 font-semibold">
        <p>Home</p>
        <p>About</p>
        <p>Contact</p>
      </div>
      <button
        onClick={() => setToggle((prev) => !prev)}
        className="p-2 bg-blue-700 text-white cursor-pointer rounded"
      >
        Create user
      </button>
    </div>
  );
};

export default Navbar;