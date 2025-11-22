import React, { Component } from 'react'
import NavbarContainer from './components/navbar/NavbarContainer';
import ServicesContainer from './components/services/ServicesContainer';

class App extends Component {
  render() {
    return (
      <>
        <NavbarContainer/>  
        <ServicesContainer/>
      </>
    );
  }
}
export default App;
