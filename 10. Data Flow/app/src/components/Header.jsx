import React, { useState } from 'react'

const Header = ({updateUser}) => {

    const [headerData] = useState('alex')

    function sendData(){
        updateUser(headerData)
    }


  return (
    <div>

        <button onClick={sendData}>Change User</button>

      
    </div>
  )
}

export default Header
