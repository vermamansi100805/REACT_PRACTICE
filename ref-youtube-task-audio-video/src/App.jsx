// import React from 'react'
// import { useRef } from 'react';

// const App = () => {
//     const inputRef= useRef()
//     let changeInput = () =>{
//         inputRef.current.placeholder="enter some text";
//         inputRef.current.style.background="#efefef"
//     }
//   return (
//     <div>
//       <input type="text" ref={inputRef} onClick={changeInput}/>
//     </div>
//   )
// }

// export default App
import React from 'react'
import Video from "./components/videos/Video"
const App = () => {
  return (
    <Video/>
  )
}

export default App

