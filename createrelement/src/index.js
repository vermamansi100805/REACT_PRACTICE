import React from "react"
import ReactDOM from 'react-dom'
import { createRoot } from "react-dom/client"
let ele = React.createElement("section",{id:"mainSection"},
  React.createElement("article",{className:"container"},
    React.createElement("main",null,
      React.createElement("h1",null,"welcome to ty"),
      React.createElement("p",null,"lorem")
    ,
    React.createElement("button",null,"view more")
  )))
createRoot(document.getElementById("root")).render(ele)
