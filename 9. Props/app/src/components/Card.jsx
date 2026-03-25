import React from 'react'

const Card = ({name,age,children,action}) => {
  return (
    <div>

        <h2>name: {name}</h2>
        <h2>age: {age}</h2>
        <h2>action: {action}</h2>

        {children}
      
    </div>
  )
}

export default Card
