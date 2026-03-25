import React, { memo } from 'react'

const Childd = () => {

    console.log('child rendering..');

  return (
    <div>
      <h1>child</h1>
    </div>
  )
}

export default memo(Childd)
