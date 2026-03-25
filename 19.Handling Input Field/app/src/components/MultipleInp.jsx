import { useState } from "react";

const MultipleInp = () => {
  // const [name,setName] = useState('')
  // const [email,setEmail] = useState('')

  // another way :

  const [data, setData] = useState({
    name: "",
    email: "",
  });

  const nameHandler = (e) => {
    setData((prev)=>{
        return{
            ...prev,
            name:e.target.value
        }
    });
  };

  const emailHandler = (e) => {
    setData((prev)=>{
        return{
            ...prev,
            email:e.target.value
        }
    });
  };

  const clearHandler = () => {
    setData({
      name: "",
      email: "",
    });
  };

  return (
    <div>
      {/* <input
         type="text" 
         value={name}
         placeholder="Enter ur name"
         onChange={(e)=>{
            setName(e.target.value)
         }}
        />

        <br />

        <input 
        type="email"
        value={email}
        placeholder="enter email"
        onChange={(e)=>{
            setEmail(e.target.value)
        }}
         />

         <button onClick={(e)=>{
            setName('')
            setEmail('')
         }}>Clear</button>

         <h1>{name}</h1>
         <h1>{email}</h1> */}

      <input
        type="text"
        value={data.name}
        placeholder="Enter ur name"
        onChange={nameHandler}
      />

      <br />

      <input
        type="text"
        value={data.email}
        placeholder="enter email"
        onChange={emailHandler}
      />

      <button onClick={clearHandler}>Clear</button>
    </div>
  );
};

export default MultipleInp;
