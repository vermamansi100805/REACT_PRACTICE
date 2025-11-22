import { Outlet } from "react-router-dom"
import SidebarMenu from "./SidebarMenu"

const Home = () => {
  return (
    <section className="courseContainer">
         <article>
            <aside className="sidebar">
              <SidebarMenu/>
            </aside>
            <aside className="contentWrapper">
              <div className="content-inner">
                 <Outlet/>
              </div>
            </aside>
         </article>
    </section>
  )
}

export default Home