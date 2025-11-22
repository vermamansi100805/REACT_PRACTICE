import { NavLink } from "react-router-dom"

const Menu = () => {
  return (
    <div className='menuBlock'>
      <section className="nav">
       <article>
        <nav>
          <ul>
            <li>
              <NavLink to="/">Home</NavLink>
            </li>
            <li>
              <NavLink to="/login">Login</NavLink>
            </li>
             <li>
              <NavLink to="/signup">Register</NavLink>
            </li>
          </ul>
        </nav>
       </article>
      </section>
    </div>
  )
}

export default Menu