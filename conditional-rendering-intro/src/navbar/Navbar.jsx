// import React from 'react'

// const Navbar = (props) => {
//     let {isLoggedIn,isSetLoggedIn} = props.data;
//     let changeState = () =>{
//         isSetLoggedIn(false)
//     }
//   if(isLoggedIn === true){
//     return (
//     <>
//       <section id="navbar">
//         <article className="container">
//             <div className="logoBlock">LOGO</div>
//             <div className="menuBlock">
//                 <ul>
//                     <li>
//                         <a href="">Home</a>
//                     </li>
//                     <li>
//                         <a href="">Services</a>
//                     </li>
//                     <li>
//                         <button onClick={changeState}>Logout</button>
//                     </li>
//                 </ul>
//             </div>
//         </article>
//       </section>
//     </>
//     )
//     }else{
//       return (
//     <>
//       <section id="navbar">
//         <article className="container">
//             <div className="logoBlock">LOGO</div>
//             <div className="menuBlock">
//                 <ul>
//                     <li>
//                         <a href="">Home</a>
//                     </li>
//                     <li>
//                         <a href="">Services</a>
//                     </li>
//                     <li>
//                         <a href="">Login</a>
//                     </li>
//                     <li>
//                         <a href="">Register</a>
//                     </li>
//                 </ul>
//             </div>
//         </article>
//       </section>
//     </>
//     )  
//     }
//   }

// export default Navbar


// import React, { Children, Fragment } from 'react'

// const Navbar = ({data:{isLoggedIn,isSetLoggedIn}}) => {
//     if(!isLoggedIn){
//         return(
//             <Fragment>
//                 <li>
//                     <a href="">Login</a>
//                 </li>
//                 <li>
//                     <a href="">Register</a>
//                 </li>
//             </Fragment>
//         );
//     }
//   return (
//     <Fragment>
//       <li>
//         <button onClick={()=>isSetLoggedIn(false)}>Logout</button>
//       </li>
//     </Fragment>
//   )
  
// }

// export default Navbar
