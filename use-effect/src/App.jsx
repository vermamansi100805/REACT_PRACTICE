import React, { useState } from 'react'
import ClassBasedComp from './ClassBasedComp';
import EffectHookExample from './EffectHookExample'
const App = () => {
  let [count,setCount] = useState(0);
  return (
    <div>
      <ClassBasedComp/>
      <hr/>
      {count<5 && <EffectHookExample counter={{count,setCount}}/>}
    </div>
  )
}

export default App
