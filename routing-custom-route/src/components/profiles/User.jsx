import React from 'react'
import { Outlet ,useLocation,useParams} from 'react-router-dom'

const User = () => {
  let location = useLocation();
  let {name} = useParams();
  console.log(name)
  console.log(location)
  //diffn useLocation returns location object and useParams return dynamic path parameter


  //useParams - Returns an object of key/value-pairs of the dynamic params from the current URL that were matched by the routes.
  //?if we want to capture dynamic path use hook called useParams
  //!if we want to use location api in react use the hook called useLocation()
  // console.log(window.location.protocol)
  // console.log(window.location.origin)
  // console.log(window.location.pathname)
  // console.log(window.location.href)
  // console.log(window.location.hash)
  // console.log(window.location.port)
  // console.log(window.location.hostname)
  // console.log(window.location.host)
  // let testLocation = () =>{
  //   window.location.assign("http://github.com/shishirabhat")
  // }
  return (
    <div>
      <h1>hello mansi please reload a page</h1>
      <h2>{name}</h2>
      {/* <button onClick={testLocation}>redirect to the page</button> */}
      {Outlet}
    </div>
  )
}

export default User
