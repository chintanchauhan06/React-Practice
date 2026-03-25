import axios from 'axios'
import React, { useState } from 'react'

const FetchUser = () => {

  const [products,setProducts] = useState([])

  const fetchProducts = async ()=>{

    const response = await axios.get('https://jsonplaceholder.typicode.com/users')
    
    setProducts(response.data)
  }

  return (
    <div>

      <button onClick={fetchProducts}>Fetch Name</button>

      {
        products.map((product)=>{
          return(
            <p key={product.id}>{product.name}</p>
          )
        })
      }
      
    </div>
  )
}

export default FetchUser
