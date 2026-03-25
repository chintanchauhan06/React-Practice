import { useMemo, useState } from "react"

const Count = () => {

    const [count,setCount] = useState(0)
    const [expensiveResult,setExpensiveResult] = useState(0)
    const [quantity,setQuantity] = useState(1)

    const expensiveTask = ()=>{

        for(i=1; i<200000000000000; i++){
            const rndmno = Math.floor(Math.random()*10)
            return rndmno
        }

        useMemo(()=>{
            const result = expensiveTask()
            setExpensiveResult(result)
            return result
        },[quantity])

    }


  return (
    <div>
        <h1>{expensiveResult}</h1>

        <button onClick={()=>{setCount(count+1)}}>count: {count}</button>

        <button onClick={()=>{setQuantity(quantity+1)}}>quantity: {quantity}</button>

        <input value={quantity} type="number" onChange={(e) => setQuantity(e.target.value)} placeholder='Enter quantity' />

      
    </div>
  )
}

export default Count
