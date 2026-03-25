import React from 'react'

const Ternary = ({isLoggedIn}) => {

  return (
    <div>
      {isLoggedIn ? <Dashboard /> : <Login />}
    </div>
  )
}

export default Ternary
