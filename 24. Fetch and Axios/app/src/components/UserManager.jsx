import axios from "axios";
import { useEffect, useState } from "react";

const UserManager = () => {

  const [users, setUsers] = useState([]);

  const [form, setForm] = useState({
    name: "",
    age: "",
    id: null
  });

  const [editMode, setEditMode] = useState(false);

  const API = "https://698f079faded595c25339696.mockapi.io/users";

  // ------------------------
  // Handle Input
  // ------------------------

  const handleChange = (e) => {

    const { name, value } = e.target;

    setForm((prev)=>({
      ...prev,
      [name]: value
    }));

  };

  // ------------------------
  // GET USERS
  // ------------------------

  const fetchUsers = async () => {

    const response = await axios.get(API);

    setUsers(response.data);

  };

  // ------------------------
  // ADD USER
  // ------------------------

  const addUser = async () => {

    if(!form.name || !form.age){
      alert("fill all fields");
      return;
    }

    await axios.post(API,{
      name: form.name,
      age: form.age
    });

    setForm({
      name:"",
      age:"",
      id:null
    });

    fetchUsers();

  };

  // ------------------------
  // EDIT USER
  // ------------------------

  const startEdit = (user)=>{

    setForm(user);

    setEditMode(true);

  };

  // ------------------------
  // UPDATE USER
  // ------------------------

  const updateUser = async () => {

    await axios.put(`${API}/${form.id}`,form);

    setEditMode(false);

    setForm({
      name:"",
      age:"",
      id:null
    });

    fetchUsers();

  };

  // ------------------------
  // DELETE USER
  // ------------------------

  const deleteUser = async (id)=>{

    await axios.delete(`${API}/${id}`);

    fetchUsers();

  };

  // ------------------------
  // LOAD DATA
  // ------------------------

  useEffect(()=>{

    fetchUsers();

  },[]);

  return (
    <div>

      <h2>User Manager</h2>

      <input
        name="name"
        placeholder="Enter Name"
        value={form.name}
        onChange={handleChange}
      />

      <input
        name="age"
        placeholder="Enter Age"
        value={form.age}
        onChange={handleChange}
      />

      {
        editMode
        ?
        <button onClick={updateUser}>Update</button>
        :
        <button onClick={addUser}>Add User</button>
      }

      <hr/>

      {
        users.map((user)=>(
          <div key={user.id}>

            <p>{user.name}</p>
            <p>{user.age}</p>

            <button onClick={()=>startEdit(user)}>
              Edit
            </button>

            <button onClick={()=>deleteUser(user.id)}>
              Delete
            </button>

          </div>
        ))
      }

    </div>
  );

};

export default UserManager;