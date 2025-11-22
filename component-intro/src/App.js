import React from "react";
import Navbar from './Navbar';
import Login from './Login';
import Register from './Register';
import About from './About';
import Logo from "./Logo";
import Menu from "./menu";
//App.js is a root component in react
//! if it is a component starts with lowercase
//~ VM2528:1 Warning: The tag <app> is unreacognized in this browser.If you want
//~ to render a React component,start its name with an uppercase letter.
const App = () => {
  return (
    <>
      <Navbar/>
      <hr/>
      <Login/>
      <About/>
      <Register/>
    </>
  )
}
export default App;
