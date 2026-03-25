import { useEffect, useState } from "react";
import Alpha from "./components/Alpha";
import Form from "./components/Form";
import Users from "./components/Users";

function App() {
  // const [count, setCount] = useState(0);
  
  const [toggle, setToggle] = useState(false);

  return (
    <>
      {/* {toggle && <Alpha />} */}
      {/* {toggle && <Form />} */}
      {toggle && <Users />}

      {/* <h1>{count}</h1> */}

      {/* <button onClick={() => setCount(count + 1)}>increment</button> */}

      <button onClick={() => setToggle(!toggle)}>Toggle</button>

    </>
  );
}

export default App;

//parent ma chnges thse to pn child ma re render thase , and koi dependency nai hoy to pn thse means parent mathi koi data child ma pass nai thata hoy to pn
