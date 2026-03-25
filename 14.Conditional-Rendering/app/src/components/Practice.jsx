import React from "react";

const UserDashboard = ({ status, users }) => {

  if (status === "loading") {
    return <p>Loading users...</p>;
  }

  if (status === "error") {
    return <p>Something went wrong</p>;
  }

  return (
    <div>

      <h1>User Dashboard</h1>

      {/* Ternary: check if users exist */}

      {users.length === 0 ? (

        <p>No users found</p>

      ) : (

        <ul>

          {/* Conditional Rendering Inside List */}

          {users.map((user) => (

            <li key={user.id} className="user-card">

              <h3>{user.name}</h3>

              {/* Short Circuit && */}

              {user.isAdmin && (
                <span className="admin-badge">Admin</span>
              )}

              {/* Ternary inside list */}

              <p>
                Status: {user.isActive ? "Active" : "Inactive"}
              </p>

            </li>

          ))}

        </ul>

      )}

    </div>
  );
};

export default UserDashboard;