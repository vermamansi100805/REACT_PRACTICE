import React from 'react'
//!child component
const Child= props => {
    console.log(props)
    console.log(typeof props)//object
  return (<div>
    <h1>{props.name}</h1>
   <h3>{props.hobbies}</h3>
    <p>I am eating {props.food}</p>
    <hr />
  </div>)
}
export default Child;