import React, { useEffect, useState } from 'react'

const Users = () => {

    const [data,setData] = useState(json.parse(localStorage.getItem('data')) || [])

    useEffect(()=>{
        (async()=>{
            const res = await fetch('https://jsonplaceholder.typicode.com/users')
            const data = await res.json()
            setData(data)
            localStorage.setItem('data',json.stringify(data))
        })()

        return ()=>{
            setData([])
            localStorage.clear()
        }
    },[])

  return (
    <div>

        {data.map((item)=>{
            return(
                <div key={item.id}>{item.name}</div>
            )
        })}
      
    </div>
  )
}

export default Users

