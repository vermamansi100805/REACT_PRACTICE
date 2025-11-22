import React from 'react';
import User from './components/navbar/User';
import Register from './components/auth/Register'
const App = () => {
  return (
    <div className='flex'>
      <div className='profile'>
        <Register />
      </div>
      <div className='user'>
        <User />
      </div>
    </div>
  );
};

export default App;
