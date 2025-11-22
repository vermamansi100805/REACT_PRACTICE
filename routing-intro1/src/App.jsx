import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
//!store all the component and it is a parent component it uses html5 history api
// console.log(window.history) return object with 3 property length, scrollRestoration, state
// let state = history.state
// console.log(state)//null ->now change to object with value mansi

//back() -> forward() -> go()
window.history.pushState({name:"mansi"},"push state example");
console.log(window.history.state)
console.log(history)

window.history.replaceState({name:"priya"},"replace state")
console.log(window.history.state)
console.log(history)

window.addEventListener("popstate",e=>{
  console.log(e.state);
})
const App = () => {
  return (
    <div>app
      
    </div>
  )
}

export default App
