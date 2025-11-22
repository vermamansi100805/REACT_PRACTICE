// //!Custom events in react 
// import React from "react";

// const App = () => {
//   let CustomEvent = () =>{
//     let yantra = new Event("red");
//     let body = document.body;
//     body.addEventListener("red",e=>{
//       e.target.style.background = "red";
//       console.log(e.target)
//     });
//     body.dispatchEvent(yantra);
//   }
//   return (
//     <div>
//       <h1>Custom event in React</h1>
//       <button onClick={CustomEvent}>Trigger Custom Event</button>
//     </div>
//   )
// }

// export default App
// import React from 'react'
// import { useState } from "react";

// const App = () => {
//   let [isShow,isSetShow] = useState(false);
//   return (
//     <div>
//       <button 
//             onMouseEnter={()=>isSetShow(true)}
//             onMouseLeave={()=>isSetShow(false)}
//       >Hover on me will get something
//       </button>
//       {isShow && <div><p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Adipisci omnis dolore minus dolor et, tempore officia iste enim quisquam illum hic. Quae eligendi quos distinctio ratione voluptatibus iusto laudantium odit quo consequuntur corporis cum, dolorem maxime tempore vel non totam nostrum corrupti dolores sint adipisci porro ipsum repudiandae! Nam odit autem vitae, quibusdam pariatur quidem dolorem impedit quae sunt rem at corrupti dolores, corporis voluptatem, obcaecati culpa eveniet officia totam laboriosam assumenda. Ducimus voluptatem fugiat dignissimos necessitatibus adipisci consequuntur veritatis nulla, laboriosam quam, officiis ad neque minus modi minima nostrum! Mollitia, voluptatibus vel. Facilis deserunt a repudiandae excepturi consequuntur ex.</p></div>}
//     </div>
//   )
// }

// export default App


// import React from 'react'

// const App = () => {
//   let ChangeBgColor = e =>{
//     console.log(e)
//     e.target.style.background = "purple";
//     e.target.style.color = "white";
//     e.target.style.width = "700px";
//     e.target.style.padding = "10px";
//     e.target.innerHTML = "QSP";
//   };
//   return (
//     <div>
//       <button onMouseOver={ChangeBgColor}>hover me</button>
//     </div>
//   )
// }

// export default App

//!Passing multiple events to the single element -> we have to use arrow function and call the functions 
import React from 'react'

const App = () => {
  let show = () =>{
    console.log("I am show");
  }
  let showOneMoreTime = () =>{
    console.log("one more time show");
  }
  let showTyLogo = () =>{
    console.log("LOGO");
  }
  let ShowMenu = () =>{
    console.log("Show Menu");
  }
  return (
    <div>
      <button onClick={()=>{show(),showOneMoreTime(),showTyLogo(),ShowMenu()}}>
        Multiple clicks
      </button>
    </div>
  )
}

export default App
