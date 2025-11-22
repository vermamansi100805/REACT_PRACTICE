//& useRef() - functional based component
//& createRef() - class based component
// import React, { Component } from 'react'
// export default class App extends Component {
//     constructor(){
//         super();
//         this.divRef=React.createRef(null);
//         this.h1ref=React.createRef(null)
//     }
// componentDidMount(){
//   console.log(this.divRef)//!ref - returns object contain a current property
//   this.h1ref.current.style.background="red"
//   this.h1ref.current.style.color="white"
//   this.h1ref.current.style.padding="10px"
//   console.log(this.h1ref)
// }
//     componentDidMount(){
//       let para = document.getElementById("para");
//       para.style.background="purple";
//       para.style.color="white";
//       para.style.padding="10px";
//     }
//   render() {
//     return (
//       <div ref={this.divRef}>
//         <h1 ref={this.h1ref}>Hello h1</h1>
//         <p id='para'>hello para</p>
//       </div>
//   ref is a built in props
//     )
//   }
// }

// import React, { Component, createRef } from 'react'

// export default class App extends Component {
//   state={
//     val:"",
//   };
//   inputRef=createRef();
//   changeInputColor = () =>{
//     this.setState({val:"Mansi"});
//     this.inputRef.current.style.background = "purple";
//     this.inputRef.current.style.width = "500px";
//     this.inputRef.current.append = "added some helping text";
//     this.inputRef.current.style.color = "white"
//   };
//   render() {
//     return (
//       <div>
//         <input
//           type="text"
//           placeholder='Change my color'
//           ref={this.inputRef}
//           value={this.state.val}
//         />
//         <button onClick={this.changeInputColor}>Change input color</button>
//       </div>
//     );
//   }
// }
import React, { createRef } from "react";

const App = () => {
  let usernameRef = createRef();
  let passwordRef = createRef();
  let getDataFromForm = (e) => {
    e.preventDefault();
    let username = usernameRef.current.value;
    let password = passwordRef.current.value;
    console.log({ username, password });
  };
  return (
    <div>
      <form>
        <input
          type="text"
          id="username"
          placeholder="username"
          ref={usernameRef}
        />
        <input
          type="password"
          id="passworrd"
          placeholder="password"
          ref={passwordRef}
        />
        <button onClick={getDataFromForm}>Submit</button>
      </form>
    </div>
  );
};

export default App;

// import React, { useRef, useState } from "react";
// import VIDEO from "./video.mp4";
// const App = () => {
//   let [play, setPlay] = useState(true);
//   let videoRef = useRef();
//   let handleSubmit = (e) => {
//     e.preventDefault();
//     if (play) {
//       videoRef.current.play();
//       setPlay(!play);
//     } else {
//       videoRef.current.pause();
//       setPlay(!play);
//     }
//   };
//   return (
//     <>
//       <video src={VIDEO} ref={videoRef}></video>
//       <button onClick={handleSubmit}>{play ? "Play" : "pause"}</button>
//     </>
//   );
// };

// export default App;
