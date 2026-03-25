import React, { memo, useEffect } from 'react'

const Alpha = ({data}) => {

    useEffect(()=>{
        console.log('child rendering..');
    })
    console.log(data);

  return (
    <div>
      Alpha
    </div>
  )
}

const EnhancedAlpha = memo(Alpha,(prevprop,nextprop)=>{
    return prevprop.data === nextprop.data
})

export default EnhancedAlpha

// export default Alpha

