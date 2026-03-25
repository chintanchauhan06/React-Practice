import { useCallback, useState } from 'react'
import './App.css'
import Childd from './Childd'

function App() {
  
  const [count,setCount] = useState(0)

  console.log('parent rendering..');

  // normal function (recreated on every re-render)

  const handleClick1 = ()=>{
    console.log('main click hun',count);
  }

  // memoized function (use same reference between renders unless dependencies change)

  const handleClick = useCallback(()=>{
    console.log('mai click hun hun');
  },[])

  return (
    <>
    parent component

    <button onClick={()=>{setCount(count+1)}}>count : {count}</button>

    <Childd handleClick={handleClick}/>
    {/* <Childd handleClick={handleClick1}/> */}

    </>
  )
}

export default App
