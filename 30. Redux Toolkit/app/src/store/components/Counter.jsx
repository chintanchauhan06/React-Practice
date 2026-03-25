import React, { useState } from 'react'
import {useSelector,useDispatch} from 'react-redux'
import { chnageByValue, increment } from '../features/counter/counterSlice'

const Counter = () => {

    const [value,setvalue] = useState(0)

    const storeValue = useSelector(state=>state.Counter.value)
    const dispatch = useDispatch()

    const handleIncrement = ()=>{
        dispatch(increment())
    }

    const handleChnageByValue = ()=>{
        dispatch(chnageByValue(value))
    }

  return (
    <div>

        <h1>{storeValue}</h1>

        <button onClick={handleIncrement}>increment</button>

        <input type="number" onChange={(e)=>{setvalue(e.target.value)}} />

        <button onClick={handleChnageByValue}>chnage by value</button>
      
    </div>
  )
}

export default Counter
