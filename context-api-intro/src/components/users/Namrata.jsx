import React, { Fragment } from 'react'
import { AirTelContextApi } from '../../context/AirtelContext';
const Namrata = () => {
    let {Consumer} = AirTelContextApi;
  return (
    <Fragment>
    <div>
        Namrata is using airtel network for data and extra things....
    </div>
    <div>
        <Consumer>
                        {
                            (value) =>{
                                return (<>
                                            <h1>Network : {value.network_name}</h1>
                                            <p>Price &#8377; : {value.price + ''}</p>
                                            <p>Validity : {value.duration} months</p>
                                            <p>Nearest tower : {value.nearest_tower}</p>
                                            <p>Sim type : {value.sim_type}</p>
                                        </>)
                            } 
                        }
                    </Consumer>
                </div>
            </Fragment>
  )
}

export default Namrata
