import React from 'react'
import { useState } from 'react';

// ========= 1.
// import Contact from './Contact'
// import anything, {two} from './test'

// const App = () => {
//   anything();
//   two();

//   return (
//     <div>
//       <h1>App Component</h1>
//       <Contact/>
//     </div>
//   )
// }


// ========= 2.
const App = () => {
  let [count, setCount] = useState(0);
  // let count = 0;

  console.log(count);

  return (
    <div>
      <h1>Count: {count}</h1>

      <button onClick={() => {
        // count++;
        setCount(count + 1);
        // console.log(count);
      }}>
        Increment
      </button>

    </div>
  )
}

export default App;
