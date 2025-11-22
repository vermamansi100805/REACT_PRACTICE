import React from "react";
import ErrorBoundary from './ErrorBoundary';
import MyComponent from './MyComponent'
const App = () => {
  return (
    <div>
      <ErrorBoundary>
        <MyComponent/>
      </ErrorBoundary>
    </div>
  )
}
//here in mycomponent it will give error when count reaches 10 
//but the error will be handled by errorboundary component
export default App