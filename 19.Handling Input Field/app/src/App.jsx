import { useState } from 'react'
import './App.css'
import MultipleInp from './MultipleInp'
import BestMultin from './BestMultin'

function App() {
  
  const [state,setState] = useState('')

  return (
    <>

    {/* <input
     type="text"
     value={state}
     placeholder='enter ur name'
     onChange={(e)=>{
      setState(e.target.value)
     }}
      />
      <br />

      <button onClick={()=>{
        setState('')
      }}>Clear</button>

      <h1>{state}</h1> */}

      {/* <MultipleInp /> */}
      <BestMultin />

    </>

  )
}

export default App
