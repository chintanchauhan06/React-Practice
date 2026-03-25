import React, { useEffect, useState } from 'react'

const Form = () => {

    const [name,setName] = useState(localStorage.getItem('name') || '')

    useEffect(()=>{
        return ()=>{
            localStorage.clear()
        }
    },[])


  return (
    <div>

        <input type="text"
         value={name} 
         placeholder='enter name' 
         onChange={(e)=>{
            setName(e.target.value)
            localStorage.setItem('name')
        }} 
         />

      
    </div>
  )
}

export default Form
