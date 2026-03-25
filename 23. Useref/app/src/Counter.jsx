import React, { useRef, useState } from "react";

const Counter = () => {

  const countRef = useRef(0);
  const [renderCount, setRenderCount] = useState(0);

  const increaseRef = () => {
    countRef.current++;
    console.log("Ref Value:", countRef.current);
  };

  const reRender = () => {
    setRenderCount(renderCount + 1);
  };

  return (
    <div>

      <p>Ref Counter: {countRef.current}</p>

      <button onClick={increaseRef}>
        Increase Ref
      </button>

      <button onClick={reRender}>
        Re-render Component
      </button>

    </div>
  );
};

export default Counter;