import React from "react";
import { useParams } from "react-router-dom";

const UserData = () => {
    let {id} = useParams()
  return <div>userdata</div>;
};

export default UserData;
