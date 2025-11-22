// import {useRef} from 'react'
// //!uncontrolled component
// //&react ref ->for the element have to add ref attribute
// const App = () => {
//   let emailRef=useRef("");
//   let passwordRef=useRef("");
//   let handleSubmit = e =>{
//     e.preventDefault();
//     let email=emailRef.current.value;
//     let password=passwordRef.current.value;
//     console.log({email,password})
//   };
//   return (
//     <section id='form'>
//       <article>
//         <h2>Login</h2>
//         <form>
//           <div className="form-group">
//             <label htmlFor="email">email</label>
//             <input type="email" placeholder="email" id="email" ref={emailRef}/>
//           </div>
//           <div className="form-group">
//             <label htmlFor="password">password</label>
//             <input type="password" placeholder="password" id="password" ref={passwordRef}/>
//           </div>
//           <div className="form-group">
//             <button onClick={handleSubmit}>Login</button>
//           </div>
//         </form>
//       </article>
//     </section>
//   )
// }

// export default App

//!controlled component
//initialize state object
//add value attribute to the input or form elements
//state mutation or state update ->add onChange event to the elements


// //!uncontrolled component with class based
// import React, { Component, createRef } from 'react'

// export default class App extends Component {
//   emailRef= createRef("")
//   passwordRef=createRef("")
//   handleSubmit = e =>{
//     e.preventDefault();
//     let email = this.emailRef.current.value;
//     let password = this.passwordRef.current.value;
//     console.log({email,password})
//   }
//   render() {
//     return (
//       <>
//         <h1>Login</h1>
//         <form>
//           <input type="email" placeholder="enter email" id='email' ref={this.emailRef}/>
//           <input type="password" placeholder="enter password" id='password' ref={this.passwordRef}/>
//           <button>Login</button>
//         </form>
//       </>
//     )
//   }
// }

//!controlled vs uncontrolled
// import React, { useState, useRef } from "react";

// function App() {
//   // ---------- Controlled ----------
//   const [controlledName, setControlledName] = useState("");

//   const handleControlledChange = (e) => {
//     setControlledName(e.target.value);
//   };

//   // ---------- Uncontrolled ----------
//   const uncontrolledRef = useRef();

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     alert(
//       `Controlled: ${controlledName}\nUncontrolled: ${uncontrolledRef.current.value}`
//     );
//   };

//   return (
//     <div style={{ display: "flex", gap: "50px", justifyContent: "center", marginTop: "30px" }}>
      
//       {/* Controlled Form */}
//       <form onSubmit={handleSubmit}>
//         <h3>Controlled Form</h3>
//         <input
//           type="text"
//           value={controlledName}
//           onChange={handleControlledChange}
//           placeholder="Type here..."
//         />
//         <p><b>Live Value:</b> {controlledName}</p>
//       </form>

//       {/* Uncontrolled Form */}
//       <form onSubmit={handleSubmit}>
//         <h3>Uncontrolled Form</h3>
//         <input
//           type="text"
//           ref={uncontrolledRef}
//           placeholder="Type here..."
//         />
//         <p><b>DOM Value:</b> (not tracked until submit)</p>
//       </form>

//       <button type="submit" onClick={handleSubmit}>
//         Submit Both
//       </button>
//     </div>
//   );
// }

// export default App;

import React, { Component, createRef } from 'react'

export default class App extends Component {
  constructor(){
    super();
    this.state={
    email:"",
    password:"",
    loading:false,
  }
  }
  handleChange = (e) =>{
    let {name,value} = e.target
    console.log(name)
    console.log(value)
    this.setState({[name]:value,loading:true})
  }
  handleSubmit = e =>{
    e.preventDefault();
    console.log(this.state)
  };
  render() {
    return (
      <div>
        <h1>Login</h1>
        <form onSubmit={this.handleSubmit}>
          <div className="form-group">
            <label htmlFor="email"></label>
            <input 
              type="email" 
              placeholder="enter email" 
              id='email' 
              name='email'
              value={this.state.email}
              onChange={this.handleChange}/>
          </div>
          <div className="form-group">
            <label htmlFor="password"></label>
            <input 
              type="password" 
              placeholder="enter password" 
              id='password' 
              name='password'
              value={this.state.password}
              onChange={this.handleChange}
            />
          </div>
          <div className="form-group">
              <button>Login</button>
          </div>
        </form>
      </div>
    )
  }
}  