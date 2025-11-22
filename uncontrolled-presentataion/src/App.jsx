// import { useRef,useEffect } from "react";
// const App = () =>{
//   let textRef = useRef()
//   let emailRef = useRef()
//   let passwordRef = useRef()
//   let handleSubmit = (e) =>{
//     e.preventDefault();
//     let text1 = textRef.current.value
//     let email1 = emailRef.current.value
//     let password1 = passwordRef.current.value
//     console.log(text1,email1,password1)
//   }
//   useEffect(()=>{
//    console.log("page re rendered")
//    })
//   return(
//     <form onSubmit={handleSubmit}>
//       <input type="text" ref={textRef}/>
//       <input type="email" ref={emailRef}/>
//       <input type="password" ref={passwordRef}/>
//       <button>Submit</button>
//     </form>
//   )
// }
// export default App;

// import React, { useEffect, useState } from 'react'

// const App = () => {
//   let [text,setText] = useState()
//   let [email,setEmail] = useState()
//   let [password,setPassword] = useState()
//   let handleSubmit = (e) => {
//     e.preventDefault();
//     console.log({text,email,password})
//   }
//   useEffect(()=>{
//     console.log("page re rendered")
//   })
//   return (
//       <form onSubmit={handleSubmit}>
//        <input type="text" value={text} onChange={(e)=>setText(e.target.value)}  />
//        <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
//       <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
//        <button>Submit</button>
//      </form>
//   )
// }

// export default App

// import React, { Component, createRef } from 'react'

// export default class App extends Component {
//   constructor(){
//     super();
//     this.textRef = createRef()
//     this.emailRef = createRef()
//     this.passwordRef = createRef()
//     this.handleSubmit = (e) =>{
//       e.preventDefault()
//       let text1 = this.textRef.current.value
//       let email1 = this.emailRef.current.value
//       let password1 = this.passwordRef.current.value
//       console.log({text1,email1,password1})
//     }
//   }
//   componentDidMount(){
//       console.log("page re-rendered")
//     }
//   render() {
//     return (
//       <form onSubmit={this.handleSubmit}>
//        <input type="text" ref={this.textRef} />
//        <input type="email" ref={this.emailRef}/>
//        <input type="password" ref={this.passwordRef}/>
//        <button>Submit</button>
//      </form>
//     )
//   }
// }

import React, { Component } from "react";

export default class App extends Component {
  constructor() {
    super();
    this.state = {
      text: "",
      email: "",
      password: "",
    };
    console.log(this.state);
    this.handleSubmit = (e) => {
      e.preventDefault();
      console.log(this.state.text);
      console.log(this.state.email);
      console.log(this.state.password);
      console.log(this.state);
    };
  }
  componentDidUpdate() {
    console.log("page re - rendered");
  }
  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <input
          type="text"
          value={this.state.text}
          onChange={(e) => this.setState({ text: e.target.value })}
        />
        <input
          type="email"
          value={this.state.email}
          onChange={(e) => this.setState({ email: e.target.value })}
        />
        <input
          type="password"
          value={this.state.password}
          onChange={(e) => this.setState({ password: e.target.value })}
        />
        <button>Submit</button>
      </form>
    );
  }
}
