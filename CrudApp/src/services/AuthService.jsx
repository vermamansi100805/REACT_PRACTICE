import AuthInstance from "../AxiosInstance/AuthInstance";
import authReducer from "../reducer/AuthReducer/AuthReducer";
import { useReducer } from "react";
const initialState = {
    payload:"",
    isLoading:false,
}