import { useState } from "react";
import axios from "axios";

const AddUser = () => {

  const [user, setUser] = useState({
    name: "",
    email: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setUser((prev) => {
      return {
        ...prev,
        [name]: value
      };
    });
  };

  const sendData = async () => {

    const response = await axios.post(
      "https://jsonplaceholder.typicode.com/users",
      user
    );

    console.log(response.data);

  };

  return (
    <div>

      <input
      type="text"
        name="name"
        placeholder="Enter name"
        value={user.name}
        onChange={handleChange}
      />

      <input
      type="email"
        name="email"
        placeholder="Enter email"
        value={user.email}
        onChange={handleChange}
      />

      <button onClick={sendData}>
        Submit
      </button>

    </div>
  );
};

export default AddUser;