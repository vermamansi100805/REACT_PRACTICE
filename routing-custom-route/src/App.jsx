// import { BrowserRouter as Router,Routes } from 'react-router-dom'
// import CustomRoutes from './routes/CustomRoutes';
// import Navbar from './components/navbar/Navbar';
// const App = () => {
//   return (
//     <Router>
//       <Navbar/>
//       <hr/>
//         <CustomRoutes/>
//     </Router>
//   )
// }

// export default App

// import { RouterProvider } from "react-router-dom"
// import { router } from "./routes/NewRouteConfig"
// const App = () => {
//   return (
//     <RouterProvider router={router}>
      
//     </RouterProvider>
//   )
// }

// export default App


import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from './layouts/Layouts';
import User from './components/profiles/User';
import Home from './pages/Home';
import Notfound from './pages/Notfound';
//! /:name - params dynamic path
const router = createBrowserRouter([
    {
        path:'/',
        element:<Layout/>,
        children:[
            {
                path:"/",
                element:<Home/>,
            },
            {
                path:":name",//this is called slaug
                element:<User/>,
            },{
                path:"*",
                element:<Notfound/>,
            },
        ]
    }
])
const App = () =>{
  return <RouterProvider router={router}></RouterProvider>
}
export default App;