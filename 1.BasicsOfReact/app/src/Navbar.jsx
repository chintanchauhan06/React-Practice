// Import Button component
import Button from "./Button";

// Navbar component receiving props
function Navbar({ data, increase }) {

  return (
    <div>

      {/* Displaying data received from App */}
      <h2>Navbar Component</h2>

      <p>Count received from App: {data}</p>

      {/* 
      Passing data again to Button component
      This shows Parent → Child → Child data flow
      */}
      <Button count={data} increase={increase} />

    </div>
  );
}

// export component
export default Navbar;