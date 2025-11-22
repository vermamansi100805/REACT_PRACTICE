import React, { Component } from 'react'
import { dbConnection } from './dbConnection';
export default class ClassBasedComp extends Component {
    constructor(){
        super();
        this.state = {
            count:0,
        };
        console.log("constructor")//this will execute only once
    }
    componentDidMount(){
        //it will render only once 
        //it is used fro side effect in class based component
        document.title = `This title is coming from class ${this.state.count}`;
        console.log("ComponentDidMount :- check re-rendered or not");
        dbConnection.connect();
    }
    componentDidUpdate(){
        document.title = `This title is coming from class with update phase ${this.state.count}`;
        console.log("ComponentDidUpdate :- check re-rendered or not");
    }//render based on state and props update -> when we click on the increment button state value changes then this will execute
    componentWillUnmount(){
        dbConnection.disConnect()
    }
    render() {
    //render method is not based place not calling side effect
    return (
      <div>
        <h1>Class based component</h1>
        <h2>{this.state.count}</h2>
        <button onClick={()=>this.setState({count:this.state.count+1})}>Increment</button>
      </div>
    )
  }
}
