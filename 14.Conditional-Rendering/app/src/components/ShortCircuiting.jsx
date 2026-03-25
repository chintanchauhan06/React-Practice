import React from 'react'

const ShortCircuiting = ({hasError}) => {
  return (
    <div>
      {hasError && <p className="error">Something went wrong</p>}
    </div>
  )
}

export default ShortCircuiting
