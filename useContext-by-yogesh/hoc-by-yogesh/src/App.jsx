import react,{createContext, useState} from 'react';
import Java from './Java';
export const userContext = createContext()
function App(){
  let [state,setState] = useState("shashi")
  return(
   
    <userContext.Provider value={state}>         
              <h1>hello from App manager is {state}</h1>
              <Java/>
    </userContext.Provider>
   
  )
}
export default App;