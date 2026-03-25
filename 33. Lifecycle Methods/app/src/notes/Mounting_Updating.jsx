import { useEffect, useState } from "react"


function App() {
 
  const [count,setCount] = useState(0)
  const [data,setData] = useState(10)

  useEffect(()=>{
    console.log('mounting...');
  },[])
  useEffect(()=>{
    console.log('count chnge hua');
  },[count])
  useEffect(()=>{
    console.log('data chnge hua');
  },[data])



  return (
    <>

    <h1>{count}</h1>
    <button onClick={()=>setCount(count+1)}>increment</button>
    <h1>{data}</h1>
    <button onClick={()=>setData(data-1)}>decrement</button>
     
    </>
  )
}

export default App
