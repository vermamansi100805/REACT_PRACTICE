import React, { Fragment } from 'react'
import MyntraContainer from './pages/navbar/MyntraContainer';
import { Outlet } from 'react-router-dom';

const MyntraLayout = () => {
  return (
    <Fragment>
      <MyntraContainer/>{/**myntra navbar block - static component */}
      <hr />
      <Outlet/>
    </Fragment>
  )
}

export default MyntraLayout
