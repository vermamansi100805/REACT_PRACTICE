import React, { Fragment } from 'react';
import { createRoot } from 'react-dom/client';
// console.log(document.all)
// console.log(React)
// createRoot(document.getElementById("root")).render(
  // <div className='container'>//adding extra node to the dom
  //   <li>hello</li>
  //   <li>world</li>
  //   <li>and india</li>
  // </div>
  // <Fragment key="1">//except key props it will not accept any other properties(class,id etc)
  //   //it we want to add properties(attributes) use div and other tag(native element)
  //   {/*----it is not adding extra node to the dom */}
  //   <li>hello</li>
  //   <li>world</li>
  //   <li>and india</li>
  // </Fragment>
  // <> -  shorthand fragment component
  //<>
  //   <li>hello</li>
  //   <li>world</li>
  //   <li>and india</li>
  //<>
  // <Fragment>
  //   <li>hello</li>
  //   <li>world</li>
  //   <li>and india</li>
  // </Fragment>
  // );

  let num1 = 10;
  let num2 = 100;
  let firstname = "mansi";
  let lastname = "verma";
  let company = "testyantra";
  createRoot(document.getElementById("root")).render(
    <Fragment>
      <h1>My firstname is {firstname.toUpperCase()}</h1>
      <p>My lastname is {lastname}</p>
      <p>i work for {company}</p>
      <p>Addition result: {num1+num2}</p>
      <div className='demo' id='demo'>
      <label htmlFor='username'></label>
      <input type='text' name='username' id='username' placeholder='username'></input>
      </div>
    </Fragment>
  )
console.log(document.all)

//{} this is jsx expression
//in js use className keyword because it is a dom property and class is a reserved keyword
//in label tag we have for attribute but in js use htmlFor 
//it will always use camel case instead of lowercase (ex - className,htmlFor)