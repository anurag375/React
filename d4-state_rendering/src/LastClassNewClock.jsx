import React from 'react'
import { useState } from 'react'

const LastClassNewClock = () => {
    let [count, setCount] = useState(0);

    console.log(`updated: ${count}`)

    return (
        <div>
            <h1>Counter: {count}</h1>
            <button onClick={() => {
                // 1> issue:  ..Batching..
                // setCount(count + 1)
                // setCount(count + 1)
                // setCount(count + 1)

                // 2> solution: 
                setCount((prev) => prev + 1)
                setCount((prev) => prev + 1)
                setCount((prev) => prev + 1)
            }}>Increment</button>
        </div>
    )
}

export default LastClassNewClock
