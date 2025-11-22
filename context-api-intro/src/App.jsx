import Namrata from "./components/users/Namrata"
import Mansi from "./components/users/Mansi"
import AirTelProvider from "./context/AirtelContext"
import Saomya from "./components/users/Saomya"

const App = () => {
  return (<>
  <AirTelProvider>
    <Mansi/>
    <hr />
    <Namrata/>
    <hr />
      <Saomya/>

  </AirTelProvider>
  </>) 
}

export default App
