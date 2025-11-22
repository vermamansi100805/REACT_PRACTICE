import { useState } from "react";

const Child = () => {
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
  const [role, setRole] = useState({
    admin: true,
    user: false,
  });
  let handleSubmit = (e) => {
    e.preventDefault();
    console.log(email);
    console.log(role)
    console.log(password);
  };
  return (
    <>
      <form onSubmit={handleSubmit} className="main-form">
        <h1>Login form</h1>
        <div>
          <label htmlFor="email">Enter email: </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="password">Enter password: </label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="role">Select role: </label>
          <select value={role}>
            <option
              value={role.admin}
              onChange={(e) => setRole({ admin: e.target.value })}
            >
              admin
            </option>
            <option
              value={role.user}
              onChange={(e) => setRole({ user: e.target.value })}
            >
              user
            </option>
          </select>
        </div>
        <button id="role">submit</button>
      </form>
    </>
  );
};
export default Child;
