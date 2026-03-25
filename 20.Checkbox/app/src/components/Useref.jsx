import React, { useState } from "react";

const SelectAll = () => {
  const [formData, setFormData] = useState({
    email: "",
    tc: false,
  });

  const handleChnage = (e) => {
    const { name, value, checked, type } = e.target;

    setFormData((prev) => {
      return {
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      };
    });

    const submitHandler = (e) => {
      e.preventDefault();
    };
  };

  return (
    <div>
      <form onSubmit={submitHandler}>
        <input
          type="email"
          name="email"
          placeholder="enter email"
          value={formData.email}
          onChange={handleChnage}
        />
        <br />
        <br />

        <label htmlFor="tc">
          <input type="checkbox" name="tc" id="tc" checked={formData.tc} onChange={handleChnage} />
          Terms and Conditions
        </label>
        <br />
        <br />

        <button type="submit">submit</button>
      </form>
    </div>
  );
};

export default SelectAll;
