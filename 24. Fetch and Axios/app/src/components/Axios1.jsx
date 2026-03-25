import axios from 'axios'
import { useState } from 'react'

const Axios1 = () => {

    const [users,setUsers] = useState([])

    const fetchData = async ()=>{

      const response = await axios({
        url : "https://698f079faded595c25339696.mockapi.io/users",
      })
      setUsers(response.data)
    }

    const postData = async ()=>{

      const response = await axios({

        url : "https://698f079faded595c25339696.mockapi.io/users",
        method : 'post',
        data : {
          name : 'mkl',
          age : 23
        }

      })
    }


  return (
    <div>

      <button onClick={fetchData}>Fetch Data</button>
      <button onClick={postData}>Post Data</button>

      {
        users.map((userDetails)=>{
          return(
            <div key={userDetails.id}>
              <p>Name : {userDetails.name}</p>
              <p>age : {userDetails.age}</p>
            </div>
          )
        })
      }
      
    </div>
  )
}

export default Axios1
