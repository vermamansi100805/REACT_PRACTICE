import { createBrowserRouter } from "react-router-dom";
import MyntraLayout from '../MyntraLayout';
import Home from './../pages/Home';
import CategoryContainer from "../component/products/category/CategoryContainer";
export const router = createBrowserRouter([
    {
        path:"/",
        element:<MyntraLayout/>,
        children:[
            {
                path:"/",
                element:<Home/>
            },{
                path:'/shop/:category',
                element:<CategoryContainer/>,
            }
        ]
    }
])