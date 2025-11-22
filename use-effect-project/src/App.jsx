import { useEffect,useState } from "react";
const App = () =>{
  let [width,setWidth] = useState(window.innerWidth);
  const updateWidth = () =>{
    setWidth(window.innerWidth);
  };
  useEffect(()=>{
    window.addEventListener('resize',updateWidth)//adding to the event stack
    //remove event listener
    //cleanup function->removing from the event stack
    return () =>{
      window.removeEventListener("resize",updateWidth);
    }
  },[width]);
  //! a "side effect" is an action that happens outside of a component's normal rendering process, such as fetching data from an API, manipulating the DOM, or setting up subscriptions
  
  useEffect(()=>{
    if(width>600){
      window.document.body.style.background = "green"
  }else{
      window.document.body.style.background="red";
  }
  },[width])
  return <div>App</div>;
};
export default App;
