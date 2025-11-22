// import React, { Component } from 'react'
// import Child1 from './Child1'
// export default class Parent1 extends Component {
//   render() {
//     return (
//       <div>
//         <Child1 name="Harry"/>
//         {/* <Child1 name="Potter"><h3>I am from Hyderabad</h3></Child1> */}
//       </div>
//     )
//   }
// }
//!in classbased component access props by this.props.propname

//&in functional based component access component by props.propname
// import React from 'react'
// import Child1 from './Child1'
// const Parent1 = () => {
//   return (
//     <div>
//       <Child1 name="Hary"><h3>I am from Hyderabad</h3></Child1>//~here h3 is children of props
//       <Child1 name="Smith"><h3>I am from Chennai</h3></Child1>
//       <Child1 name="Peter"><h3>I am from Bangalore</h3></Child1>
//       <Child1 name="Allen"> <h3>I am from Kolkatta</h3></Child1>
//     </div>
//   )
// }
// export default Parent1

// import React, { Component } from 'react'
// import Child1 from './Child1'
// export default class Parent1 extends Component {
//   render() {
//     return (
//       <div>
//         <Child1 courseName="MernStack">
//           <ul>
//             <li>HTML</li>
//             <li>CSS</li>
//             <li>JS</li>
//             <li>REACTJS</li>
//           </ul>
//         </Child1>
//         <Child1 courseName="JavaFullStack">
//           <ul>
//             <li>core java</li>
//             <li>spring</li>
//             <li>js</li>
//             <li>react</li>
//           </ul>
//         </Child1>
//         <Child1 courseName="PythonFullStack">
//           <ul>
//             <li>Python</li>
//             <li>Django</li>
//             <li>js</li>
//             <li>react</li>
//           </ul>
//         </Child1>
//       </div>
//     )
//   }
// }

//!! component as a child
import React, { Fragment } from 'react'
import Child1 from './Child1'
import SignUp from './SignUp'
import Login from './Login'
const Parent1 = () => {
  return (
    <Fragment>
      <Child1>
        <Login>
          <h1>I am login page</h1>
        </Login>
        <SignUp>
          <h1>I am signup page</h1>
        </SignUp>
      </Child1>
    </Fragment>
  )
}
export default Parent1