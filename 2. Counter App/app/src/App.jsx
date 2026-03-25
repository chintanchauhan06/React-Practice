import { useState } from "react"
import "./App.css"
import Button from "./Button"

function App(){

  // state variable
  const [count, setCount] = useState(0)


  // increment function
  const increment = () => {

    // using functional update (best practice)
    setCount(prevCount => prevCount + 1)
  }


  // decrement function
  const decrement = () => {

    setCount(prevCount => prevCount - 1)
  }


  // reset function
  const reset = () => {

    setCount(0)
  }


  return(

    <>
    
      <h1>Counter App</h1>

      <p>Count : {count}</p>

      <div className="buttons">

        {/* passing props */}
        <Button text="➕ Increment" func={increment}/>

        <Button text="➖ Decrement" func={decrement}/>

        <Button text="🔄 Reset" func={reset}/>

      </div>

    </>

  )
}

export default App