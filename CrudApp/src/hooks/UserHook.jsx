// import { useContext, useEffect } from "react";
// import { usercontextApi } from "../context/UserContext";
// import SingleUser from './../components/users/SingleUser';
// //! Custom Hooks starts with use and uppercase
// const useFetchUser = ()=>{
//    let {users,fetchUsers,SingleUser} = useContext(usercontextApi);
//    let id = users.filter(user => user.id === user.id);
//    console.log(id);
//    useEffect(()=>{
//     fetchUsers();
//    },[]);
//    console.log(users);
//    return users;
// }
// export default useFetchUser;

import { useContext } from "react";
import { usercontextApi } from "../context/UserContext";

const useFetchUser = () => {
  const { users, isLoading } = useContext(usercontextApi);

  return {
    users: Array.isArray(users) ? users : [], // ✅ safety
    isLoading,
  };
};

export default useFetchUser;
