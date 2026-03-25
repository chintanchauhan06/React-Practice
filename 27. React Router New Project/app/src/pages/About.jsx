import React from "react";
import { useLoaderData } from "react-router-dom";

const About = () => {
  const users = useLoaderData();

  return (
    <div>
      <h1>Users</h1>
      {users.map((user) => {
        return <p key={user.id}>{user.name}</p>;
      })}
    </div>
  );
};

export default About;
