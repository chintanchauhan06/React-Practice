import React, { useState } from 'react'

const GrpChewtarr = () => {

  const techStack = ["html","css","js","react"]

  const [language,setLanguage] = useState([])

  const handleChange = ()=>{

    const value = e.target.value
    const checked = e.target.checked

    setLanguage(prev=>
      checked
      ?
      [...prev,value]
      :
      [prev.filter]
    )

    
    
  }

  return (
    <div>
      
    </div>
  )
}

export default GrpChewtarr


