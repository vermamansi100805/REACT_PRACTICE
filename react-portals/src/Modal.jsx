import ReactDOM from "react-dom";
console.log(ReactDOM);
const Modal = ({ toggle: { toggle, handleToggle }, children }) => {
  console.log(toggle);

  //! create element outside of react hierarchy means outside of div->id->root
  //^ that's why we need createPortal
  return ReactDOM.createPortal(
    <>{children}</>,
    document.getElementById("modal")
  );
};
export default Modal;
