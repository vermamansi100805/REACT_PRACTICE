import React, { useContext } from "react";
import { Fragment } from "react";
import { NavLink, Link } from "react-router-dom";
import { AuthContextApi } from "../../context/AuthContext";

const Menu = () => {
  let { isAuth, Logout, currrent_user } = useContext(AuthContextApi);
  const IsAuth = () => {
    return (
      <Fragment>
        <li>
          <Link to={`/users/${currrent_user?.id}`}>{currrent_user?.name}</Link>
        </li>
        <li>
          <figure>
            <picture>
              <img
                src={currrent_user?.avatar}
                alt={currrent_user?.name}
                className="avatar"
              />
            </picture>
          </figure>
        </li>
        <li>
          <button className="log-btn" onClick={() => Logout()}>
            Logout
          </button>
        </li>
      </Fragment>
    );
  };
  const IsAnonymousUser = () => {
    return (
      <Fragment>
        <li>
          <NavLink
            to="/login"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Login
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/signup"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            signup
          </NavLink>
        </li>
      </Fragment>
    );
  };
  return (
    <section className="navbar">
      <article>
        <ul>
          <li>
            <NavLink
              to="/"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Home
            </NavLink>
          </li>
          {isAuth === undefined || null ? <IsAnonymousUser /> : <IsAuth />}
        </ul>
      </article>
    </section>
  );
};

export default Menu;
