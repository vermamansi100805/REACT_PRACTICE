import { createContext } from "react";
export const AirTelContextApi = createContext("")
let {Provider} = AirTelContextApi;
const AirTelProvider = ({children}) =>{
    return <Provider
        value={{
            network_name:"Airtel",
            sim_type:"micro",
            price:500,
            data:4,
            duration:1,
            nearest_tower:'bangalore',
        }}
    >{children}</Provider>
}
export default AirTelProvider ;