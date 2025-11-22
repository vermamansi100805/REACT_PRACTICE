import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'


const SidebarMenu = () => {
  return (
    <div>
     <ul>
        <li>
          <NavLink to="/">Home</NavLink>
        </li>
        <li>
          <NavLink to="/create-course">Create Course</NavLink>
        </li>
        <li>
          <NavLink to="/users">Users</NavLink>
        </li>
     </ul>
    </div>
  )
}

export default SidebarMenu