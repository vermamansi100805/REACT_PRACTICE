// import React from 'react'
// import Styles from './register.module.css'
// console.log(Styles,"Register")
// const Register = () => {
//   return (
//     <div className={Styles.auth}>{/*Stylesmodule.classname*/}
//       <h2>Register</h2>
//       <form className={Styles.form} >
//         <div>
//             <label htmlFor="email" className={Styles.label}>Email</label>
//             <input type="text" placeholder='Enter email' className={Styles.input}/>
//         </div>
//         <div>
//             <label htmlFor="password" className={Styles.label}>Password</label>
//             <input type="password" placeholder='Enter password' className={Styles.input}/>
//         </div>
//       </form>
//     </div>
//   )
// }

// export default Register

import React from 'react'
import Styles from './register.module.css'
console.log(Styles,"Register")
const Register = () => {
  return (
    <div className={Styles.auth}>{/*Stylesmodule.classname*/}
      <h2>Register</h2>
      <form className={Styles.form} >
        <div>
            <label htmlFor="email" className={Styles.label}>Email</label>
            <input type="text" placeholder='Enter email' className={Styles.input}/>
        </div>
        <div>
            <label htmlFor="password" className={Styles.label}>Password</label>
            <input type="password" placeholder='Enter password' className={Styles.input}/>
        </div>
      </form>
    </div>
  )
}

export default Register
