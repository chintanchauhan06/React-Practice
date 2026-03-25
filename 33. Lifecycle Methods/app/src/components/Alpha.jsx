import React, { useState,useEffect } from "react";


const Alpha = () => {

  const [count, setCount] = useState(0);

//   useEffect(() => {
//     console.log("re render hua");
//   });

  useEffect(() => {
    console.log("mounting..");

    return ()=>{
        console.log("unmounting..");
    }
  },[]);

  return (
    <div>
      <h1>alpha {count}</h1>
      <button
        onClick={() => {
          setCount(count + 1);
        }}
      >
        increment
      </button>
    </div>
  );
};

export default Alpha;
