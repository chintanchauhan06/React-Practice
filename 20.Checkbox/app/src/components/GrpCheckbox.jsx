import { useState } from "react";

const GrpCheckbox = () => {
  const [langauage, setLanguage] = useState({
    html: false,
    css: false,
    js: false,
  });

  const handleChange = (e) => {
    const key = e.target.name;

    setLanguage((prev) => {
      return {
        ...prev,
        [key]: e.target.checked,
      };
    });
  };

  return (
    <div>
      <label htmlFor="html">
        <input
          type="checkbox"
          name="html"
          id="html"
          checked={langauage.html}
          onChange={handleChange}
        />
        html
      </label>
      <br />
      <br />
      <label htmlFor="css">
        <input
          type="checkbox"
          name="css"
          id="css"
          checked={langauage.css}
          onChange={handleChange}
        />
        css
      </label>
      <br />
      <br />
      <label htmlFor="js">
        <input
          type="checkbox"
          name="js"
          id="js"
          checked={langauage.js}
          onChange={handleChange}
        />
        js
      </label>
      <br />
      <br />
    </div>
  );
};

export default GrpCheckbox;
