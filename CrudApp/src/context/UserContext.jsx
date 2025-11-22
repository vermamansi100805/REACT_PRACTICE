// import { createContext, useContext, useEffect, useReducer } from "react";
// import userReducer from "../reducer/UserReducer/UserReducer";
// import { USER_API_INSTANCE } from "../AxiosInstance/UsersAxiosInstance";
// export let usercontextApi = createContext();
// const initialState = {
//     users:null,
//     isLoading:true,
//     singleUser:null,
// };
//  const UserProvider = ({children}) =>{ 
//     let [users,dispatch] = useReducer(userReducer,initialState);
//     let fetchUsers  = async ()=>{
//         try {
//         let {data} = await USER_API_INSTANCE.get("/users");
//         dispatch({type:"FETCH",users:data});
//         } catch (error) {
//             console.log(error);
//         }
//     };
// const fetchSingleUser = async(id) =>{
//     try {
//         let {data} = await USER_API_INSTANCE.get(`/users/${id}`);
//         dispatch({type:'SINGLE_USER',singleUser:data})
//     } catch (error) {
//         console.log(error);
//     }
// }

//     return <usercontextApi.Provider value={{users,fetchUsers,fetchSingleUser,singleUser:users.singleUser}}>
//         {children}
//     </usercontextApi.Provider>
// }
// export default UserProvider;
// //!Custom Hook
// export let UseAllUsers = ()=>{
//     const {users,fetchUsers} = useContext(usercontextApi);
//     useEffect(()=>{
//         fetchUsers();
//     },[]);
//     return users;
// }

import { createContext, useContext, useEffect, useReducer } from "react";
import userReducer from "../reducer/UserReducer/UserReducer";
import { USER_API_INSTANCE } from "../AxiosInstance/UsersAxiosInstance";

export const usercontextApi = createContext();

const initialState = {
  users: [],          // ✅ start with empty array
  isLoading: true,
  singleUser: null,
};

const UserProvider = ({ children }) => {
  const [state, dispatch] = useReducer(userReducer, initialState);

  // Fetch all users
  const fetchUsers = async () => {
    try {
      let { data } = await USER_API_INSTANCE.get("/users");
      // make sure data is array
      dispatch({ type: "FETCH", users: Array.isArray(data) ? data : [] });
    } catch (error) {
      console.log(error);
    }
  };

  // Fetch single user
  const fetchSingleUser = async (id) => {
    try {
      let { data } = await USER_API_INSTANCE.get(`/users/${id}`);
      dispatch({ type: "SINGLE_USER", singleUser: data });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <usercontextApi.Provider
      value={{
        users: state.users,
        isLoading: state.isLoading,
        singleUser: state.singleUser,
        fetchUsers,
        fetchSingleUser,
      }}
    >
      {children}
    </usercontextApi.Provider>
  );
};

export default UserProvider;

// ✅ Custom hook for all users
export const UseAllUsers = () => {
  const { users, fetchUsers, isLoading } = useContext(usercontextApi);

  useEffect(() => {
    fetchUsers();
  }, []);

  return { users, isLoading };
};
