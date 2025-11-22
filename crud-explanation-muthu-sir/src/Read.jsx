import axios from "axios";
import React, { useEffect, useState } from "react";
import { Outlet, useNavigate, useParams } from "react-router-dom";
function Read() {
  let navigate = useNavigate();
  let { userId } = useParams();
  let [userData, setUserData] = useState(null);
  useEffect(() => {
    axios.get("http://localhost:3000/users/" + userId).then(
      (d) => setUserData(d.data),
      (e) => e
    );
  }, []);
  return (
    <div className="user-data">
      <h1>Name : {userData != null ? userData.name : ""}</h1>
      <h1>Email : {userData != null ? userData.email : ""}</h1>
      <h1>Phone : {userData != null ? userData.phone : ""}</h1>
      <button onClick={(e) => navigate(-1)}>back</button>
    </div>
  );
}
export default Read;
