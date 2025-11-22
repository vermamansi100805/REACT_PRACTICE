import React from 'react'
import Menu from './Menu'
import Logo from './Logo'
const NavbarContainer = () => {
  return (
    <section id="navbar">
        <nav className="nav">
            <Logo/>
            <Menu/>
        </nav>
    </section>
  )
}

export default NavbarContainer
