import { useState } from "react";

function App(){

 const [formData,setFormData] = useState({
  name:"",
  email:"",
  skills:[],
  accept:false
 })

 const handleChange = (e)=>{

  const {name,value,checked,type} = e.target

  if(type === "checkbox" && name === "skills"){

   setFormData(prev => ({
    ...prev,
    skills: checked
     ? [...prev.skills,value]
     : prev.skills.filter(skill => skill !== value)
   }))

  }else{

   setFormData(prev => ({
    ...prev,
    [name]: type === "checkbox" ? checked : value
   }))

  }

 }

 const handleSubmit = (e)=>{
  e.preventDefault()
  console.log(formData)
 }

 return(

  <form onSubmit={handleSubmit}>

   <input
    type="text"
    name="name"
    placeholder="Enter name"
    value={formData.name}
    onChange={handleChange}
   />

   <br/><br/>

   <input
    type="email"
    name="email"
    placeholder="Enter email"
    value={formData.email}
    onChange={handleChange}
   />

   <br/><br/>

   <h3>Select Skills</h3>

   <label>
    <input
     type="checkbox"
     name="skills"
     value="html"
     checked={formData.skills.includes("html")}
     onChange={handleChange}
    />
    HTML
   </label>

   <label>
    <input
     type="checkbox"
     name="skills"
     value="css"
     checked={formData.skills.includes("css")}
     onChange={handleChange}
    />
    CSS
   </label>

   <label>
    <input
     type="checkbox"
     name="skills"
     value="js"
     checked={formData.skills.includes("js")}
     onChange={handleChange}
    />
    JS
   </label>

   <br/><br/>

   <label>
    <input
     type="checkbox"
     name="accept"
     checked={formData.accept}
     onChange={handleChange}
    />
    Accept Terms
   </label>

   <br/><br/>

   <button type="submit">Submit</button>

  </form>

 )

}

export default App