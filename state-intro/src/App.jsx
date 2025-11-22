// import React, { Component, useState } from 'react'

// // export default class App extends Component {
// //!state object in class based component
// //constructor is mounting only once..to the dom.
// //   state={
// //     username : "Mansi verma",
// //   };
// // constructor(){
// //   super();
// //   this.state = {
// //     username : "mansi"
// //   };
// // }
// //render method is rendering each time
// //   render() {
// //     return <div>My name is {this.state.username}</div>
// //   }
// // }

// //~state in function based component -> stateless ->does not have state property
// //!in functional based component
// // const App = () => {
// //   const username = React.useState("mansi")
// //   return (
// //     <>
// //       <h1>My name is {username}</h1>
// //     </>
// //   )
// // }
// //export default App;


// // export default class App extends Component {
// //   state = {
// //     username:"mansi"
// //   };//*we cannot mutate the states directly ->use the setState() method
// //   render() {
// //     return (
// //       <div>
// //         <h1>{this.state.username}</h1>
// //         {/* <button onClick={()=>{this.state.username = "dixith"}}>Update name</button> do not mutate state directly
// //         use useState()*/}
// //         {/* do declare state we can use built in property state
// //         and if we want to update the state we have to use setState() 
// //         it accepts a parameter called as object  */}
// //         <button onClick={()=>{this.setState({username:"pragya"})}}>Update name</button>
// //         </div>
// //     )
// //   }
// // }

// // const App = ()  => {
//   // let array = [undefined,function(){}];
//   // console.log(array[1])
//   // console.log(useState()[1])
//   // const [username,setUsername] = useState("mansi")//useState("inital/default value")
//   //here destructuring is used useState has two value first value i am storing in username
//   //2nd value i am storing in setUsername
//   // console.log(username)
//   // console.log(setUsername)

//   //^ useState hook is the basic hook in the function based component to provide stateful in functional based component
//   //! rule 1 - it should be within a Component
//   //& useState is react hook that allow us to add state to the function based Component
//   //&it return an array with two value one is for inital value and 
//   //&the other is the function for updating the initial value

// //   return (
// //     <>
// //          <h1>{username}</h1>
// //          <button onClick={()=>setUsername("namrata")}>update name</button>   
// //     </>
// //   )
// // }
// // export default App;

// //****if we want to create state similar to class based state and passed value as object ****/
// const App = () => {
//   const [state,setState] = useState({username:"mansi"});//&passing object as inital value
//   //we can store anything string,number,object array
//   return (
//     <>
//       <h1>{state.username}</h1>
//       <button onClick={()=>setState({username:"pragya"})}>Update name</button> 
//     </>
//   )
// }
// export default App;
import React from 'react'
import {useState} from 'react'
const App = () => {
  let[username,setUsername] = useState("Hari");
 console.log(username);
 return (
 <div>
 <h1>{username}</h1>
 <button onClick={()=>{setUsername("Chandana")}}>UpdateUsername</button>
 </div>
 )
 }


export default App
