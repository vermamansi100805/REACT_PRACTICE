import React from 'react';
import { useState,useEffect } from 'react';
import { dbConnection } from './dbConnection';
const EffectHookExample = ({counter:{count,setCount}}) => {
    // const [count,setCount] = useState(0)
    // const [count2,setCount2] = useState(0)
    
    //!render() in functional based component
    // useEffect(()=>{
    //     console.log("Check re-rendered or not in Functional based component")
    // })execute again again and when state and props value changes->render()
    
    //!ComponentDidMount() in functional based component
    // useEffect(()=>{
    //     console.log("Check re-rendered or not in Functional based component")
    //  },[]);//it will execute only once ->empty array dependencies means i.e ComponentDidMount()
    
    //!ComponentDidUpdate() in functional based component
    // useEffect(()=>{
    //     console.log("Check re-rendered or not in Functional based component")
    //  },[count,count2]);//it will execute again and again only when the count and count2 state value change like ComponentDidUpdate()
    

    //!ComponentWillUnmount() in functional based component
    useEffect(()=>{
        dbConnection.connect();
        return () =>{
            dbConnection.disConnect()
        };//^ componentWillUnmount()
    })
    return (
    <div>
        <h1>Functional based component</h1>
        <h2>{count}</h2>
        <button onClick={()=>setCount(count+1)}>Increment</button>
        {/* <button onClick={()=>setCount2(count2-1)}>Decrement</button> */}
      </div>    
)
}

export default EffectHookExample
