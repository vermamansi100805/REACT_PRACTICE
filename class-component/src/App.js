import React from 'react';
import './App.css';

//!class based component
// class App extends React.Component{
//   // ~let x = "mansi" ->variable declaration is not allowed inside the class
//   x = "mansi"//property
//   render(){
//     console.log(this);
//     return (
//       <>
//         <h1>I am class based component</h1>
//       </>
//     );
//   }
// }

//!functional based component
const App = () =>{
  console.log(this)//window object
  return (
    <>
      <h1>I am functional based component</h1>
    </>
  )
}
export default App;
