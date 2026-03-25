// Import React hook
import { useState } from "react";

// Import Navbar component
import Navbar from "./Navbar";

// Main component
function App() {

  // React state
  // count = current value
  // setCount = function to update value
  const [count, setCount] = useState(0);

  // function to increase count
  function increment() {
    // update state
    setCount(count + 1);
  }

  return (
    <>
      {/* Main heading */}
      <h1>React Practice Example</h1>

      {/* 
      Sending data to Navbar using props
      count → current number
      increment → function to update number
      */}
      <Navbar data={count} increase={increment} />

    </>
  );
}

// export component
export default App;