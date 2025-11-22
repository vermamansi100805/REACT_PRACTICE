//!BY using class based component
// import React, { Component } from 'react'
// export default class App extends Component {
//     state = {
//         count:0,
//         loading:false,
//         name:"Mansi"
//     };
//     Increment = () => { this.setState({count:this.state.count+1,loading:true,name:"Pragya"})};
//     Decrement = () => {this.setState({count:this.state.count-1,loading:true,name:"Saomya"})};
//     Reset = () => {this.setState({count:0,loading:true,name:"Namrata"})};
//   render() {
//     return (
//       <div>
//         <p>Increment/ decrement by <strong>{this.state.name}</strong></p>
//         <h1>{this.state.count}</h1>
//         <div className="btn-group">
//             <button onClick={this.Increment}>Increment</button>
//             <button onClick={this.Decrement}>Decrement</button>
//             <button onClick={this.Reset}>Reset</button>
//             </div>
//       </div>
//     )
//   }
// }

//*By using functional based component
// import React, { Component, useState } from 'react'
// const App = () =>{
//     let [state,setState]=useState({
//         count:0,
//         loading:false,
//         name:"Mansi"
//     })
//     let Increment = () => { setState({count:state.count+1,loading:true,name:"Pragya"})};
//     let Decrement = () => {setState({count:state.count-1,loading:true,name:"Saomya"})};
//     let Reset = () => {setState({count:0,loading:true,name:"Namrata"})};
//     return (
//       <div>
//         <p>Increment/ decrement by <strong>{state.name}</strong></p>
//         <h1>{state.count}</h1>
//         <div className="btn-group">
//             <button onClick={Increment}>Increment</button>
//             <button onClick={Decrement}>Decrement</button>
//             <button onClick={Reset}>Reset</button>
//             </div>
//       </div>
//     )
//   }
// export default App;

// import React, { useState } from 'react'
// const App = () => {
// let [count,setCount] = useState(0);
// let Addition = () =>{
// setCount(count+1);
// setCount(count+2)
// }
// return (
// <div>
// <h1>{count}</h1>
// <button onClick={Addition}>Increment</button>
// </div>
// )
// }
// export default App

//adding previous values in cart:
import React, { useState } from 'react'
const App = () => {
let [cart,setCart] = useState(0);
let AddToCart = () =>{
setCart(preValue => preValue + 100)
setCart((preValue)=> preValue + 20)
}
return (
<div>
<h1>{cart}</h1>
<button onClick={AddToCart}>AddToCart</button>
</div>
)
}
export default App