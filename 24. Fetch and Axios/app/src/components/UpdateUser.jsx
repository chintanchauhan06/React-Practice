import axios from "axios";

const updateProduct = async () => {

  const response = await axios.put(
    "https://jsonplaceholder.typicode.com/posts/1",
    {
      title: "Updated Product Name"
    }
  );

  console.log(response.data);

};