import React, { useState } from 'react'

const Counter = () => {

    const [count,setCount] = useState(0)

    function increase(){
        setCount(prev=>prev+1)
    }
    function decrease(){
        setCount(prev=>prev-1)
    }
    function reset(){
        setCount(0)
    }

  return (
    <div>
        <h1>{count}</h1>

        <button onClick={increase}>Increase</button>
        <button onClick={decrease}>decrease</button>
        <button onClick={reset}>reset</button>
      
    </div>
  )
}

export default Counter
