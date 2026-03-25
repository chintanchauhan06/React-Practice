import { useEffect, useState } from 'react'
import './App.css'
import EnhancedAlpha from './Alpha';
import Alpha from './Alpha';

function App() {

  const [count,setCount] = useState(0)

  const [obj,setObj] = useState({
    name:'manas'
  })

  useEffect(()=>{
    console.log('parent rendering..');
  })
  
  return (
    <>
    <h1>{count}</h1>

    <button onClick={()=>{setCount(count+1)}}>increment</button>

    {/* <Alpha/> */}
    {/* <EnhancedAlpha data={{name:'mkl'}}/> */}
    
    <EnhancedAlpha data={obj}/>
      
    </>
  )
}

export default App
