import { useRoutes } from "react-router-dom";
import Login from './../components/auth/Login';
import Register from './../components/auth/Register';
import User from './../components/profiles/User';
import Notfound from './../pages/Notfound';
import Home from './../pages/Home';
const CustomRoutes = () =>{
    let element = useRoutes([
        {
            path:'/',
            element:<Home/>,
        },
        {
            path:'/login',
            element:<Login/>,
        },
        {
            path:'/register',
            element:<Register/>,
        },
        {
            path:'/user',
            element:<User/>,
        },{
            path:'*',
            element:<Notfound/>,
        }
    ])
    return element
}
export default CustomRoutes;