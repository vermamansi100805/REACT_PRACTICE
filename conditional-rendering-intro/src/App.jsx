// import React, { useState } from 'react'

// const App = () => {
//   let [displayText,setDisplayText] = useState(false)
//   if(displayText){
//     return (
//     <>
//       <h1>Welcome to testyantra</h1>  
//       <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Harum mollitia necessitatibus ut. Fugit cupiditate, minima in enim reprehenderit officiis magnam voluptate? Libero molestiae sint laboriosam nam nobis alias dignissimos placeat nemo laborum maxime, voluptatem enim quaerat nihil consequatur aliquid minus.</p>
//     </>
//   )
//   }else{
//     return(
//       <>
//       <h1>no data is available</h1>
//     </>
//     )
//   }
  
  
// }

// export default App

// import React, { useState } from 'react'
// import Navbar from './navbar/Navbar';
// const App = () => {
//   const [isLoggedIn,isSetLoggedIn] = useState(true);
//   return (
//     <div>
//       <Navbar data={{isLoggedIn,isSetLoggedIn}}/>
//     </div>
//   )
// }

// export default App

//!by using if else statement
// import React, { useState } from 'react'

// const App = () => {
//   const [mode,setMode]=useState("c");
//   const [color,setColor]=useState("yellow")
//   if(mode==="a" && color==="red"){
//     return <h1 style={{color:color}}>Mode is A</h1>
//   }else if(mode==="b" && color==="green"){
//     return <h1 style={{color:color}}>Mode is B</h1>
//   }if(mode==="c" && color==="yellow"){
//     return <h1 style={{color:color}}>Mode is C</h1>
//   }else{
//     return <h1>No matching keyword</h1>
//   }
// }

// export default App

//!by using switch statement
import React, { useState } from 'react'

const App = () => {
  const [mode,setMode]=useState("b0");
  const [color,setColor]=useState("green")
  switch(true) {
  case mode ==="a" && color==="red":
    return <h1 style={{color}}>Mode is A</h1>;
  case mode ==="b" && color==="green":
    return <h1 style={{color}}>Mode is B</h1>;
  case mode === "c" && color==="yellow":
    return <h1 style={{color}}>Mode is C</h1>;
  default:
    return <h1>No matching keyword</h1>;
}

};

export default App


