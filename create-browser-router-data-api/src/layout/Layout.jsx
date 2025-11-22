import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import Notfound from './../pages/Notfound';
const Layout = () => {
    //children are outlets
    //whenever we are using children you should use outlets and it will render children element
    //render the child route element 
  return (
    <div>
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
      <hr />
      <Outlet/>
    </div>
  )
}

export default Layout
