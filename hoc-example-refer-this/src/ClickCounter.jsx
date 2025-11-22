  import testyantra from "./App";
function ClickCounter({ data, state }) {
  return <button onClick={data}>current value is: {state}</button>;
}
export default testyantra(ClickCounter);
