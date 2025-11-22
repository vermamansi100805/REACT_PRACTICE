import { createBrowserRouter } from "react-router-dom";
import Layout from './../layouts/Layouts';
import User from './../components/profiles/User';
import Home from './../pages/Home';
import Login from './../components/auth/Login';
import Register from './../components/auth/Register';
import Notfound from './../pages/Notfound';

export const router = createBrowserRouter([
    {
        path:'/',
        element:<Layout/>,
        children:[
            {
                path:"/",
                element:<Home/>,
            },
            {
                path:"/login",
                element:<Login/>,
            },{
                path:"/register",
                element:<Register/>,
            },{
                path:"/user",
                element:<User/>,
            },{
                path:"*",
                element:<Notfound/>,
            },
        ]
    }
])