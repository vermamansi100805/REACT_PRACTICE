import React, { Fragment } from 'react'
import { Link, Outlet } from 'react-router-dom'
import Notfound from './../pages/Notfound';
const Layout = () => {
  const users = [
    {
      id:1,
      name:"Mansi",
      company:"pyspiders"
    },
    {
      id:2,
      name:"Isha",
      company:"jspiders"
    },
    {
      id:3,
      name:"Namrata",
      company:"Fireflink"
    }
  ]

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
            <Link to="/user">
              {
                users.map(user=>{
                  return (<Fragment key={user.id}>
                          <li>
                            <Link to={`/${user.name}`} key={user.id}>
                            {user.name}</Link>
                          </li>

                  </Fragment>)
                })
              }
              </Link>
        </li>
      </ul>
      <hr />
      {<Outlet/>}
    </div>
  )
}

export default Layout
