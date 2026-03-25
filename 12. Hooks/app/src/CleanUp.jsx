import React, { useEffect } from 'react'

const CleanUp = () => {

    useEffect(()=>{
        const timer = setInterval(() => {
            console.log('running timer');
        }, 1000)

        return()=>{
            clearInterval(timer)
            console.log('timer stopped');
        }
    })

  return (
    <div>
      <h1>Timer running</h1>
    </div>
  )
}

export default CleanUp
