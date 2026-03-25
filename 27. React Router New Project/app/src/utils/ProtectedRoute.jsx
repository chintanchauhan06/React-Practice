import React from 'react'

const ProtectedRoute = () => {

  const isAuthenticated = false   //simulate login

  const protectedRoute = ({children}) =>{
    if(!isAuthenticated){
      return <Navigate to="/login" replace/>
    }
    return children
  }

}

export default ProtectedRoute
