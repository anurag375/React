import React, { useState } from "react";

const App = () => {
  console.log("app rendering...");
// 1>
  // useState-->mainatain state in react functional component, rerenders the component when state changes, updates the state asynchronously, 
  // let [user, setUser] = useState("aman");

  let handleClick = () => setUser("baman");
    

  const [count, setCount] = useState(0);
  let [user, setUser] = useState({name: "Raman"});
  // let [user, setUser] = useState(0);

  return (
    <div>
      {/* 1> */}
    {/* <h1>User: {user}</h1>
    <button onClick={handleClick}> change user</button> */}

      {/* 2. */}
      <h1>Count is - {count}</h1>
      <h1>name is - {user.name}</h1>

      <button onClick={() => {
        setCount(count + 1);
      }}>increment
      </button>
      <button onClick={() => {
          // user++;
          setUser({name: "Baman"});
        }}
      >
        Change name
      </button>
    </div>
  );
};

export default App;