import "./App.css";

function App() {

  const handleClick = (name) => {
    console.log("Button clicked by:", name);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Form submitted");
  };

  return (
    <div>

      <button onClick={() => handleClick("Chintan")}>
        Click
      </button>

      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Enter text" />
        <button type="submit">Submit</button>
      </form>

    </div>
  );
}

export default App;
