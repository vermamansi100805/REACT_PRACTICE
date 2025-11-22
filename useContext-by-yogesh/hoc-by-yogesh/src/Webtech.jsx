import React, { useContext } from "react";
import { userContext } from "./App";
const Webtech = () => {
  let user = useContext(userContext);
  return (
    <>
      <h1>Hello from webtech manager is {user}</h1>
    </>
  );
};

export default Webtech;
