// import React, { useState } from "react";
// const Hoc = (WrappedComponent) =>{
//     // let [profile,setProfile] = useState({
//     //     name:"mansi",
//     //     age:19,
//     //     company:"testyantra",
//     //     salary:1234567,
//     //     gender:"female",
//     //     city:"bangalore",
//     //     hobbies:["watching movies","playing cricket"],
//     // });
//     return function(){
//         return(
//               <WrappedComponent profile={{name:"mansi", age:21,company:"qspiders"}}/>
//         )
//         }
//     return comp;
// };
// export default Hoc;
// //? Hoc() -> hoc is like a function that takes a component as an argument and 
// //?returns enhanced version of the component

// // let MyComp = () =>{
// //     return <h1>Hello</h1>
// // };
// // Hoc(MyComp);

import React from 'react';

const withFetch = (WrappedComponent) => {
  return class extends React.Component {
    constructor() {
      super();
      this.state = {
        data: null,
        loading: true,
        error: null,
      };
    }

    async componentDidMount() {
      try {
        const res = await window.fetch("https://api.github.com/users");
        const finalData = await res.json();
        this.setState({ data: finalData, loading: false });
      } catch (error) {
        this.setState({ error, loading: false });
      }
    }

    render() {
      return (
        <WrappedComponent
          data={this.state.data}
          loading={this.state.loading}
          error={this.state.error}
        />
      );
    }
  };
};

export default withFetch;
