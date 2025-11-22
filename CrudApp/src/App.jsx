import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Layout from "./components/Layout"
import "../src/global.css"
import Home from "./components/Home"
import CreateCourse from "./components/CreateCourse"
import NotFound from "./components/NotFound"
import AllCourses from "./components/AllCourses"
import CourseDetails from "./components/CourseDetails"
import EditCourse from "./components/EditCourse"
import AllUsers from "./components/users/AllUsers"
import SingleUser from "./components/users/SingleUser"
import Register from "./components/auth/Register"
import Login from "./components/auth/Login"
let routes = createBrowserRouter([
    {
        path:"/",
        element:<Layout/>,
        children:[
            {
                path:"/",
                element:<Home/>,
                children:[
                    {
                     index:true,
                     element:<AllCourses/>
                    },
                    {
                      path:"/create-course",
                      element:<CreateCourse/>
                    },
                    {
                      path:"/:id",
                      element:<CourseDetails/>
                    },
                    {
                      path:"edit/:id",
                      element:<EditCourse/>
                    },
                    {
                      path:"users",
                      element:<AllUsers/>
                    },
                    {
                      path:"/users/:id",
                      element:<SingleUser/>
                    }
                ]
            },
            {
              path:"/signup",
              element:<Register/>
            },
            {
              path:"/login",
              element:<Login/>
            },
            {
                path:"*",
                element:<NotFound/>
            }
        ]
    }
])

const App = () => {
  return (
    <RouterProvider router={routes}></RouterProvider>
  )
}

export default App