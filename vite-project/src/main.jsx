//to create react application which is needed two important modules
//1.React
//2.reactDOM
import React from 'react';
import ReactDOM from 'react-dom';
import { createRoot } from 'react-dom/client';
console.log("react",React);//return object
console.log("React DOM",ReactDOM);//return object
//before react 18 we are using render method
//after react 18 we are using createRoot method    
createRoot(document.getElementById('root')).render(<h1>Hello</h1>)//container,element