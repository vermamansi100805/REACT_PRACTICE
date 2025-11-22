import React from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'

const Profile = () => {
  let profileData = useLocation();
  let {avatar_url,login,html_url} = profileData.state;
  return (
    <section id='profile'>
      <article>
        <header>
          <NavLink to="/users" className='back_btn'>Back</NavLink>
          <picture>
            <img src={avatar_url} alt={login} />
          </picture>
        </header>
        <main>
          <h2>{login}</h2>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione perspiciatis praesentium, optio quisquam pariatur cumque suscipit culpa atque enim debitis nisi qui doloribus explicabo esse laborum, voluptatibus modi iusto magni cum. Optio, similique? Nihil, minus, ipsam vel laudantium culpa reprehenderit dolor corrupti eligendi dignissimos repellat aspernatur, sapiente doloribus quae! Voluptate.</p>
          <a href={html_url} target='_black' rel='noreferrer'>View Github Profile</a>
        </main>
      </article>
    </section>
  )
}

export default Profile
