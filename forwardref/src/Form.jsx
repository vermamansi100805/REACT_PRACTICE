import React from "react";
import MyInput from "./MyInput";
import { useRef } from "react";
const Form = () => {
  let ref = useRef();
  let handleClick = () => {
    ref.current.focus();
    ref.current.style.background = "red";
  };
  return (
    <div>
      <MyInput
        ref={ref}
        label="Enter name"
        placeholder="enter name"
        type="text"
      />
      <button onClick={handleClick}>Change</button>
    </div>
  );
};

export default Form;
