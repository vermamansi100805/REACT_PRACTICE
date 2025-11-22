import React from 'react'
import { BrowserRouter,Routes,Route,Link } from 'react-router-dom';
import Home from './pages/Home'
import Login from './components/auth/Login'
import Register from './components/auth/Register'
import User from './components/profiles/User';
import Notfound from './pages/Notfound';

const App = () => {
  return (
    <BrowserRouter>

        
         {/*! we are not using anchor tag because it is refreshing my page
         //^ alternative is Link component and it will accept a attribute called to*/}
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/login">Login</Link>
            </li>
            <li>
              <Link to="/register">Register</Link>
            </li>
            <li>
              <Link to="/user">User</Link>
            </li>
          </ul>


      <Routes>
        {/* routes is new component introduced in react router dom v6 onwards and it replaces
        the switch component */}
        <Route path='/' element={<Home/>}/>{/**child component that renders a specific ui component
         * when url matches the specified path using path attribute
         */}
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/User' element={<User/>}/>
        {/** Page not found and page not found always should be ate the bottom of the route */}
        <Route path='*' element={<Notfound/>}/>      
      </Routes>
      
    </BrowserRouter>
  )
}

export default App
