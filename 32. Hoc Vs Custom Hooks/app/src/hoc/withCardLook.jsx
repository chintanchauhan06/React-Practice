import React from 'react'

const withCardLook = (WrappedComponent) => {
  return (props)=>{
    return(
        <div className='bg-gray-700 p-10 rounded-2xl mb-3'>
          <h1>{props.user}</h1>
        <WrappedComponent {...user}/>
        <h1>this is nested component</h1>
        </div>
    )
  }
}

export default withCardLook
