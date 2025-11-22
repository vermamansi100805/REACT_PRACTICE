import React from 'react'
import { Outlet } from 'react-router-dom'
import { Toaster } from 'react-hot-toast';
import NavbarContainer from './NavbarContainer';
const Layouts = () => {
  return (
    <section id='main-block'>
        <article className="container">
            <NavbarContainer/>
            <Toaster/>
            <Outlet/>
        </article>
    </section>
  )
}

export default Layouts