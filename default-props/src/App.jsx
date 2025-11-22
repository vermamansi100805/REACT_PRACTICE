import React from 'react';
import Child1 from './Child1';

const Parent1 = () => {
  return (
    <div>
      <Child1 name="Chandana" company="TestYantra" salary={50000}/>
      <Child1 name="Mansi" company="Accenture" salary={34567}/>
      <Child1 name="Saomya" company="Google"/>
      <Child1 name="Swetha" company="Microsoft" salary={40000}/>
      <Child1 company="Fireflink"/>
    </div>
  );
};

export default Parent1;
