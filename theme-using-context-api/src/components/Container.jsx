import React, { useState } from 'react'
import { useContext ,useRef} from 'react'
import { themeContextApi } from './context/themeContext'
const Container = () => {
    const [toggle,setToggle]=useState(false)
    const {light,dark} =useContext(themeContextApi);
    let elemRef = useRef();
    let handleTheme = () =>{
        setToggle(!toggle);
        if(toggle===true){
            elemRef.current.style.background = dark.background;
            elemRef.current.style.color = dark.color;
        }else{
            elemRef.current.style.background = light.background;
            elemRef.current.style.color = light.color;
        }
    }
  return (
    <div ref={elemRef}>
      <h1>I am Container block</h1>
      <button style={{float:"right"}} onClick={handleTheme}>{toggle?"Dark":"Light"}</button>
      <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laudantium totam hic accusantium porro vitae animi iusto. Harum, id a, at nam exercitationem consequatur error dolores ut vitae sit soluta est cumque adipisci, dolor eum consectetur quidem laudantium perspiciatis dignissimos nemo impedit! Atque tempore veniam tempora accusantium nobis enim et nulla vitae sed maiores architecto nesciunt illum hic quae quis dignissimos omnis, laborum ab laudantium officia. Dolorem laborum, quas repellat voluptate voluptatum saepe blanditiis deleniti quae voluptatem? Quidem suscipit ipsum veniam nam dicta minima nihil saepe sapiente temporibus dolore laudantium molestias atque hic animi molestiae, ducimus voluptatibus odit enim laboriosam impedit.</p>
    </div>
  )
}

export default Container
