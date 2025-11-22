// import React, { Component, Fragment } from 'react'

// export default class App extends Component {
//   //storing arrays inside a class based components
//   state = {
//     languages:["java","python","web tech","sql","mongodb"]
//   };//&pass only object or null
//   //inside class i can pass only property,method,constructor,accessor
//   //inside consturctor i can access variable
//   //!console.log(state)->error
//   render() {
//     console.log(this.state)//print value but gives //!warning App.state: must be set to an object or null
//     return (
//       <div>
//         {this.state.languages.map((val,index)=>(
//           <Fragment key={index}>
//             <li>{val}</li>
//           </Fragment>
//         ))}
//       </div>
//     )
//   }
// }

// import React, { useState } from 'react'
// import { Fragment } from 'react';
// const App = () => {
//   let [languages,setLanguages] = useState([
//     "java",
//     "python",
//     "web tech",
//     "sql",
//     "mongodb"]);
//   return (
//     <div>
//       {languages.map((val,index)=>{
//          return (
//          <Fragment key={index}>
//              <li>{val}</li>
//            </Fragment>
//           )
//         }
//      )
//     }
//     </div>
//   )
// }

// export default App

//! Applying condition on my states bcz if it holds null,undefined,boolean value it will not give
// import React, { Component } from 'react'

// export default class App extends Component {
//   state = {
//     isAvailable : true,
//   };
//   render() {
//     if(this.state.isAvailable===true){
//       return(
//         <>
//           <h1>Yes i am available on internet.</h1>
//         </>
//       )      
//     }else{
//       return(
//         <>
//           <h1>No i am not available on internet.</h1>
//         </>
//       )
//     }
    
//   }
// }

import React, { useState } from 'react'

const App = () => {
  let [isOnline,isSetOnline] = useState(null);
  if(isOnline===null){
    return(
        <>
          <h1>Yes i am available on internet.</h1>
        </>
      )
  }else{
    return(
        <>
          <h1>No i am not available on internet.</h1>
        </>
      )
  }
  
}
export default App