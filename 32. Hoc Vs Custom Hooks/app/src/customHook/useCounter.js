import { useState } from "react"

export const useCounter = (initailState)=>{

    const [count,setCount] = useState(initailState)

    const increment = ()=>{
        setCount(count+1)
    }
    const decrement = ()=>{
        setCount(count-1)
    }
   

    return{
        count,
        increment,
        decrement,
        
    }
}