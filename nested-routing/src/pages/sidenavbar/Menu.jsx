import React from 'react'
import { Link } from 'react-router-dom'
const Menu = () => {
  return (
    <div className='sideMenu'>
        <div className="logo">TESTYANTRA</div>
        <div className="menu">
            <ul>
                <li>
                    <Link to="/">Dashboard</Link>
                </li>
                <li>
                    <a href="/">Users</a>
                </li>
                <li>
                    <a href="/products">Products</a>
                </li>
                
            </ul>
        </div>
    </div>
  )
}

export default Menu