import axios from "axios";
import { useEffect, useState } from "react";

const Project = () => {
  const [users, setusers] = useState([]);
  const [details, setDetails] = useState({
    name: "",
    age: "",
  });

  const handleOnChange = (e) => {
    const { name, value } = e.target;

    setDetails((prevDetails) => {
      return {
        ...prevDetails,
        [name]: value,
      };
    });
  };

  const fetchData = async () => {
    const response = await axios.get(
      "https://698f079faded595c25339696.mockapi.io/users ",
    );
    setusers(response.data);
  };

  const postData = async () => {
    if (details.name === "" || details.age === "") {
      alert("please fill all details");
      return;
    }

    await axios.post(
      "https://698f079faded595c25339696.mockapi.io/users",
      details,
    );

    setDetails({
      name: "",
      age: "",
    });

    fetchData();
  };

  const editData = async () => {
    await axios.put(
      `https://698f079faded595c25339696.mockapi.io/users/${details.id}`,
      details,
    );
    setDetails({
      name: "",
      age: "",
    });
    fetchData();
  };

  const deleteUser = async (id) => {
    await axios.delete(
      `https://698f079faded595c25339696.mockapi.io/users/${id}`,
    );
    fetchData();
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <input
        type="text"
        placeholder="enter your name"
        name="name"
        value={details.name}
        onChange={handleOnChange}
      />
      <br />
      <br />
      <input
        type="number"
        placeholder="enter your age"
        name="age"
        value={details.age}
        onChange={handleOnChange}
      />
      <br />
      <br />
      <hr />

      {details.editMode ? (
        <button onClick={editData}>Save Data</button>
      ) : (
        <button onClick={postData}>Post Data</button>
      )}

      {users.map((userDetails) => {
        return (
          <div className="bg-gray-700 p-6 rounded-xl my-2" key={userDetails.id}>
            <p>Name : {userDetails.name}</p>
            <p>age : {userDetails.age}</p>
            <button
              className="mt-3 mr-5"
              onClick={() => {
                setDetails({ ...userDetails, editMode: true });
              }}
            >
              Edit Data
            </button>
            <button
              onClick={() => {
                deleteUser(userDetails.id);
              }}
            >
              Delete
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default Project;
