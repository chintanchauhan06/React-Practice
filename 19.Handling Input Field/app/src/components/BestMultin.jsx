import { useState } from "react";

const BestMultin = () => {
  const [data, setData] = useState({
    name: "",
    email: "",
  });

  const inputHandler = (e) => {
    const { name, value } = e.target;

    setData((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  const clearHandler = () => {
    setData({
      name: "",
      email: "",
    });
  };

  return (
    <div>
      <input
        type="text"
        name="name"
        placeholder="enter ur name"
        value={data.name}
        onChange={inputHandler}
      />
      <br />
      <br />
      <input
        type="text"
        name="email"
        placeholder="enter ur email"
        value={data.email}
        onChange={inputHandler}
      />
      <br />
      <br />
      <button onClick={clearHandler}>clear</button>
      <h1>{data.name}</h1>
      <h1>{data.email}</h1>
    </div>
  );
};

export default BestMultin;
