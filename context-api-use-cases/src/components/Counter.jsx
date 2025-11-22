// import React, { Fragment } from 'react'
// import {CounterContextApi} from './context/CounterContext'
// const Counter = () => {
//   return (
//         <Fragment>
//             <CounterContextApi.Consumer>
//                 {
//                     (val)=>{
//                         return (
//                             <Fragment>
//                                 <h1>{val.count}</h1>
//                                 <button onClick={val.Increment}>Increment</button>
//                                 <button onClick={val.Decrement}>Decrement</button>
//                                 <button onClick={val.Reset}>Reset</button>  
//                             </Fragment>
//                         )
//                     }
//                 }
//             </CounterContextApi.Consumer>
//         </Fragment>
//   )
// }

// export default Counter

//? This is Recommeneded one
// //! useContext is the alernative for Consumer
// import { useContext } from 'react';
// import { CounterContextApi } from './context/CounterContext';
// import React from 'react'

// const Counter = () => {
//     let {count,Increment,Decrement,Reset} = useContext(CounterContextApi);
//   return (
//     <div>
//       <h1>{count}</h1>
//       <button onClick={Increment}>Increment</button>
//       <button onClick={Decrement}>Decrement</button>
//       <button onClick={Reset}>Reset</button>
//     </div>
//   )
// }
// export default Counter


import React, { Component } from 'react'
import { CounterContextApi } from './context/CounterContext';

export default class Counter extends Component {
    static contextType=CounterContextApi
  render() {
    let value = this.context;
    return (
      <div>
        <h1>{value.count}</h1>
       <button onClick={value.Increment}>Increment</button>
       <button onClick={value.Decrement}>Decrement</button>
       <button onClick={value.Reset}>Reset</button>
      </div>
    )
  }
}
//Counter.contextType = CounterContextApi;