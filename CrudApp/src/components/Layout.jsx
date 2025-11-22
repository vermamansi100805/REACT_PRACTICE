import { Outlet } from "react-router-dom"
import NavbarContainer from "./NavbarContainer"
import { Toaster } from 'react-hot-toast';
const Layout = () => {
  return (
    <div>
        <NavbarContainer/>
        <Toaster/>
        <Outlet/>
    </div>
  )
}

export default Layout