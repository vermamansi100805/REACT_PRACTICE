import { useState } from "react";

function testyantra(Employee) {
  function EnhancedEmployee() {
    const [count, setCount] = useState(0);
    function Increment() {
      setCount(count + 1);
    }
     return <Employee data={Increment} state={count} />;
  }
  return EnhancedEmployee;
 
}
export default testyantra;
