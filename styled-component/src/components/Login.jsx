import React from 'react'
//! 1st way
import * as styles from './login.module.css';
let {auth,blue,red,green,active}=styles;
console.log(styles)
//? 2nd way
// import colors from './login.module.css';
// import Styles from './login.module.css'
// console.log(Styles,"login")
// console.log(colors)//object
const Login = () => {
  return (
    <div id={auth} className={active}>
        <h1>Login</h1>
      <form style={{background:blue}}>
        <div>
            <label htmlFor="email" style={{color:green}}>Email</label>
            <input type="text" placeholder='Enter email'/>
        </div>
        <div>
            <label htmlFor="password" >Password</label>
            <input type="password" placeholder='Enter password'/>
        </div>
      </form>
    </div>
  )
}

export default Login
