//version v6.4 onwards data api
//if you needed data api follow below syntax
//createBrowserRouter enables data api's like loaders,actions,fetcher and many more
//we do not require data api then go for BrowserRouter

//^difference createBrowserRouter enables features like data api loaders,actions,fetcher and many more
//version v6.0 only added history api's without data api
//multiple routes use - []


import { createBrowserRouter,RouterProvider,Routes,Link } from "react-router-dom";
import React from 'react'
import Home from './pages/Home'
import Login from './components/auth/Login'
import Register from './components/auth/Register'
import User from './components/profiles/User'
import Layout from "./layout/Layout";
import NotFound from './pages/Notfound'
const router = createBrowserRouter([{
  path:"/",
  element:<Layout/>,
  children:[
  {
  path:"/",
  element:<Home/>,
  },
  {
  path:"/login",
  element:<Login/>
},
{
  path:"/user",
  element:<User/>,
},
{
  path:"/register",
  element:<Register/>,
},
{
  path:"*",
  element:<NotFound/>,
}]
}])

console.log(router)
const App = () => {
  return <>
    <RouterProvider router={router}>
    
    </RouterProvider>
    </>
}

export default App
