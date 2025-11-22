// import React from 'react'
// import Profile from './components/auth/Profile'
// import Navbar from './components/auth/navbar/Navbar'
// const App = () => {
//   //&hoc is not a part of react API 
//   //!it is advance react pattern  it is a js techniques that allow you to 
//   //! encapsulate  and share logic/data between multiple components ex-props
//   //^enables you to enhance the functionality of the components adding extra features
//   //
//   return (
//     <div>
//       <Profile/>
//       <Navbar/>  
//     </div>
//   )
// }

// export default App

import React from 'react'
import Profile from './components/auth/Profile'

const App = () => {
  return (
    <div className='flex'>
      <div className="profile">
        <Profile/>
      </div>
      <div className="user">
        <User/>
      </div>
    </div>
  )
}

export default App

