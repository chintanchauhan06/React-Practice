import { useState } from "react";

function App(){

  const [formData,setFormData] = useState({
    name:"",
    email:"",
    password:""
  })

  const handleChange = (e)=>{

    const {name,value} = e.target

    setFormData(prev => ({
      ...prev,
      [name]:value
    }))
  }

  const handleSubmit = (e)=>{
    e.preventDefault()
    console.log("Form Data:",formData)
  }

  const handleClear = ()=>{
    setFormData({
      name:"",
      email:"",
      password:""
    })
  }

  return(
    <div>

      <h2>Signup Form</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
        />

        <br/><br/>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
        />

        <br/><br/>

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
        />

        <br/><br/>

        <button type="submit">Submit</button>

        <button type="button" onClick={handleClear}>
          Clear
        </button>

      </form>

    </div>
  )
}

export default App