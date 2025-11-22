// import React, { Component } from 'react'
// export default class Child1 extends Component {
//     render() {
//         console.log(this.props.name)
//         // console.log(this.props.children)
//         return (
//             <>
//                 <h1>My name is {this.props.name}</h1>
//             </>
            
//         )
//     }
// }
// import React from 'react'
// const Child1 = (props) => {
//     console.log(props);
//     return (
//         <div>
//             <p>{props.name}</p>
//             <strong>{props.children}</strong>
//         </div>
//     )
//     }
// export default Child1
// import React, { Component } from 'react'

// export default class Child1 extends Component {
//   render() {
//     return (
//       <div>
//         <h1>{this.props.courseName}</h1>
//         <strong>{this.props.children}</strong>
//       </div>
//     )
//   }
// }
   
import React, { Fragment } from 'react'
const Child1 = (props) => {
    console.log(props);
    return (
        <Fragment>
            <hr />
            <h1>I am child component</h1>
            {props.children}
        </Fragment>
    )
}
export default Child1