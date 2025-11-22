  import React from 'react'
  import { Route, Routes } from 'react-router-dom'
  import Home from './Home'
  import Nav from './Nav'
  import User from './User'
  import UserData from './UserData'
  const App = () => {
    return (
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/nav' element={<Nav/>}/>
        <Route path='/user' element={<User/>}>
          <Route path=':id' element={<UserData/>}/>
        </Route>
      </Routes>
    )
  }

  export default App
