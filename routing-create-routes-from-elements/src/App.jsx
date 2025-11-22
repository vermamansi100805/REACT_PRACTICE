import { createBrowserRouter,Routes,Route,RouterProvider,createRoutesFromElements, BrowserRouter } from "react-router-dom";
import Layouts from './layouts/Layouts'
import Home from './pages/Home';
import User from './components/profiles/User';
import Notfound from './pages/Notfound';
import Register from './components/auth/Register';
import Login from './components/auth/Login';

//!2nd way jsx syntax
const router = createBrowserRouter(
  createRoutesFromElements(
  <Route path="/" element={<Layouts/>}>
    <Route path="/" element={<Home/>}/>
    <Route path="/login" element={<Login/>}/>
    <Route path="/register" element={<Register/>}/>
    <Route path="/user" element={<User/>}/>
    <Route path="*" element={<Notfound/>}/>    
  </Route>
));

//!3rd way object syntax
// const router = createBrowserRouter([{
//   path:'/',
//   element:<Layouts/>,
//   children:[
//     {
//       path:"/",
//       element:<Home/>
//     },
//     {
//       path:"/login",
//       element:<Login/>
//     },
//     {
//       path:"/register",
//       element:<Register/>
//     },
//     {
//       path:"/user",
//       element:<User/>
//     },
//     {
//       path:"*",
//       element:<Notfound/>
//     }
//   ]
// }])

const App = () =>{
  return <RouterProvider router={router} ></RouterProvider>

  //!1st way
  // return <BrowserRouter>
  //   <Routes>
  //     <Route path="/" element={<Home/>}/>
  //     <Route path="/login" element={<Login/>}/>
  //     <Route path="/user" element={<User/>}/>
  //     <Route path="/register" element={<Register/>}/>
  //     <Route path="*" element={<Notfound/>}/>
  //   </Routes>
  // </BrowserRouter>
}
export default App;
