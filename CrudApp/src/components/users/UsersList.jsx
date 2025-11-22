import { useContext } from "react";
import { UserContext } from "../../context/UserContext";

const UsersList = () => {
  const { users } = useContext(UserContext);

  return (
    <div>
      <h2>Users List</h2>
      <ul>
        {users.map((u) => (
          <li key={u.id}>{u.name} - {u.email}</li>
        ))}
      </ul>
    </div>
  );
};

export default UsersList;
