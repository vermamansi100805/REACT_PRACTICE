import React from 'react'
import Root from './components/Root'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Dashboard from './components/users/Dashboard';
import Home from './pages/Home';
import AllUsers from './components/users/AllUsers';
import Products from './components/products/Products';
const router = createBrowserRouter([
  {
    path:"/",
    element:<Root/>,
    children:[
      {
        path:"/",
        element:<Dashboard/>,
        children:[
          {
            // path:"/all-users",
             index:true,//make it default
            element:<AllUsers/>
          },
          {
            path:"products",
            element:<Products/>
          }
        ],
      },
    ],
  },
]);
const App = () => {
  return <RouterProvider router={router}></RouterProvider>
}

export default App
