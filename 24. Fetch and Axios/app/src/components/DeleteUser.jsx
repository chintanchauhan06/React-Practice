import axios from "axios";

const deleteProduct = async (id) => {

  await axios.delete(
    `https://jsonplaceholder.typicode.com/posts/${id}`
  );

};