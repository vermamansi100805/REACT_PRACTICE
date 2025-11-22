import { useReducer,createContext } from "react"
import authReducer from "../reducer/AuthReducer/AuthReducer";
import AuthInstance from "../AxiosInstance/AuthInstance";
export const AuthContextApi = createContext();

const initialState = {
  payload: [],          // ✅ start with empty array
  isLoading: true,
};
const AuthProvider = ({children})=>{
    let [auth,dispatch] = useReducer(authReducer,initialState);
    const signup =async (payload)=>{
      let {data} = await AuthInstance.post('/users',payload);
      dispatch({type:"SIGNUP",payload:data})
    }
    console.log(auth);
  return <AuthContextApi.Provider value={{auth,signup}}>
    {children}
  </AuthContextApi.Provider>
}
export default AuthProvider;