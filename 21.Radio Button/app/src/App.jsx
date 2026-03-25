import { useState } from "react";
import "./App.css";

function App() {
  const [gender, setGender] = useState("");
  const genders = ["male", "female", "other"];

  return (
    <>
      {genders.map((item) => {
        <label key={item} htmlFor={item}>
          <input
            type="radio"
            name="gender"
            id={item}
            value={item}
            checked={gender === item}
            onChange={(e)=>{
              setGender(e.target.value)
            }}
          />
          {item}
        </label>;
      })}
    </>
  );
}

export default App;
