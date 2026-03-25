import axios from "axios";

const Fetch = () => {
  
  const fetchData = async () => {

    // const response = await fetch("https://jsonplaceholder.typicode.com/users");

    // if (!response.ok) {
    //   throw new Error("failed to fetch user");
    // }

    // const data = await response.json();
    // console.log(data);

    // fetch('https://jsonplaceholder.typicode.com/users')
    // .then(response=>response.json())
    // .then(data=>console.log(data))

    const data = await axios.get("https://jsonplaceholder.typicode.com/users");
    console.log(data.data);
  };

  return (
    <div>
      <button onClick={fetchData}>Fetch Data</button>
    </div>
  );
};

export default Fetch;
