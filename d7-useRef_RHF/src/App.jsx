import React, { useRef } from "react";
import Form from "./components/Form";
import RHF from "./components/RHF";

const App = () => {
  console.log("app rendering...");
  // 2>
  let inpRef = useRef();

  return (
    <div className="h-screen p-5 bg-gray-300 w-full">

      {/* 2> */}
      {/* <input ref={inpRef} type="text" placeholder="enter anything" />
      <button onClick={() => console.log(inpRef.current.value)} className="border-gray-400">submit</button> */}

        {/* 1> */}
      <h1 className="mb-8">Hey this is form</h1>
      {/* <Form /> */}

      {/* 3> */}
      <RHF />
    </div>
  );
};

export default App;