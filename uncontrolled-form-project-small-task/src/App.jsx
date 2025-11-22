import React, { useRef, useState } from 'react'

const App = () => {
  let emailRef = useRef(null);
  let passwordRef = useRef(null);
  let [userData, setUserData] = useState({});  // to store submitted data

  const handleSubmit = (e) => {
    e.preventDefault();
    let email = emailRef.current.value;
    let password = passwordRef.current.value;

    let obj = { email, password };
    setUserData(obj);  
    console.log(obj);
  };

  return <>
      <form onSubmit={handleSubmit}>
        <input type="email" ref={emailRef} placeholder="Enter email" /><br />
        <input type="password" ref={passwordRef} placeholder="Enter password" /><br />
        <button>Submit</button>
      </form>

      {userData.email && 
        <div>
          <h3>Form Data:</h3>
          <p><strong>Email:</strong> {userData.email}</p>
          <p><strong>Password:</strong> {userData.password}</p>
        </div>
      }
    </>
};

export default App;
