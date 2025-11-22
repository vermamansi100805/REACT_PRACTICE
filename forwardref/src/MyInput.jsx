import React from "react";
//!forwardRef
//^ forward ref is sending ref property from one component into another component
const MyInput = (props, ref) => {
  console.log(props);
  return (
    <div>
      {props.label}
      <input {...props} ref={ref} />
    </div>
  );
};

export default React.forwardRef(MyInput);
