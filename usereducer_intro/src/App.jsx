import { useReducer,useState } from "react";
// let initialState = {
//   name:"mansi",
//   company:"testyantra",
//   salary:10000,
// }
// const App = () =>{
  //let [value,setValue] = useState("")
//   console.log(useReducer)
//   console.log(useReducer())//[undefined,f(){}]->function name is dispatchReducerAction
//   let [state,dispatch] = useReducer(()=>{},initialState)//reducer function,initial state
//   console.log(state)//state is going to hold object i.e initial state object
//   return(
//     <div>
//       <h1>{state.name}</h1>
//       <p>{state.company}</p>
//     </div>
//   )
// }
// export default App;

let initalState = {
  count:0,
}
let reducer = (state,action)=>{
  console.log(state)
  switch (action.type) {
    case "INCREMENT":
      return {count:state.count+1};

    case "DECREMENT":
      return {count:state.count-1}
    
    case "RESET":
      return {count:0,}; 
    default:
      return state;
  }
};
const App = () => {
  let [state,dispatch] = useReducer(reducer,initalState)
  console.log(state)
  return (
    <div>
      <h1>{state.count}</h1>
      <button onClick={()=>dispatch({type:"INCREMENT"})}>Increment</button>
      <button onClick={()=>dispatch({type:"DECREMENT"})}>Decrement</button>
      <button onClick={()=>dispatch({type:"RESET"})}>Reset</button>
    </div>
  )
}

export default App