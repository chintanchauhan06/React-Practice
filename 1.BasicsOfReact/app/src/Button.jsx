// Button component receiving props
function Button({ count, increase }) {

  return (
    <div>

      {/* Show count value */}
      <h3>Button Component</h3>

      <p>Current Count: {count}</p>

      {/* 
      When button clicks,
      it calls function received from App
      */}
      <button onClick={increase}>
        Increment Count
      </button>

    </div>
  );
}

// export component
export default Button;