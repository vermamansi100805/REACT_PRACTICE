import React from 'react'
import Child from './child';
//!parent component
const App=props=> {
    return (
    <div>
      <h1>{props.city}</h1>
      <h2>{props.college}</h2>
      <Child  food= "pav bhaji" name="mansi verma"/>{/*3 child and 1 parent here i am sending data -to first child*/}
      <Child food="ukdiche modak" hobbies={{key: ["key", ["singing","dancing","exploring"]]}}/>
      <Child/>{/*it is also child but i am not sending data*/}
    </div>
  );
};
export default App;

//main->parent
//App->child
//child ->grandchild
