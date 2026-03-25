import axios from 'axios'

const Axios = () => {

  const config = {

    baseURL : 'https://jsonplaceholder.typicode.com',
    url : '/users',
    headers :{
      accept : 'application/json',
      'Content-Type' : 'application/json',
      Authority : 'Bearer dnddj'
    },
    timeout : '200',
    params :{
      name: 'mkl',
      age : 23,
    },

  }

  const fetch = async ()=>{
    const response = await axios(config);
    console.log(response.data);
  }

  return (
    <div>
      <button onClick={fetch}>Fetch Data</button>
    </div>
  )
}

export default Axios



