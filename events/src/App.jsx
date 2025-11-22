import React, { Component } from 'react'

export default class App extends Component {
  constructor(){
    super();
    this.state = {
      count:0,
    };
    console.log(this + "this key coming from constructor is the right place for binding this keyword");
    //! first way
    this.Increment = this.Increment.bind(this)//constructor bindig
  }
  Increment(){
    console.log(this)//!point to window object that's why we are getting undefined
    this.setState({count:this.state.count + 1});//undefined
  }
  //& second way ->use this one only
  Decrement = () => {
    this.setState({count:this.state.count-1})
  };//arrow function binding
  render() {
    return (
      <div>
        <h1>{this.state.count}</h1>
        <button onClick={this.Increment}>
          Incremented with constructor bind{" "}
        </button>
        {/* //constructor binding */}
        <button onClick={()=>this.setState({count:this.state.count+1})}>Increment with inline arrow function</button>
        {/* inline arrow function binding third way*/}
        <button onClick={this.Increment.bind(this)}>
          Increment with inline bind
        </button>
        <button onClick={this.Decrement}>Decrement with arrow function</button>
        {/*arrow function binding*/ }
        <button onClick={()=>{this.setState({count:0})}}>Reset</button>
      </div>
    )
  }
}
