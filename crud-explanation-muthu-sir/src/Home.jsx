import React, { useEffect, useState } from "react";
import axios from "axios";
import { NavLink, useNavigate } from "react-router-dom";
const Home = () => {
  let navigate = useNavigate();
  const [data, setData] = useState(null);
  useEffect(() => {
    axios.get("http://localhost:3000/users").then(
      ({ data }) => setData(data),
      (e) => e
    );
  }, []);
  return (
    <div className="container">
      <NavLink className="add-data" to={"/add"}>
        Add++
      </NavLink>
      <article>
        <table>
          <thead>
            <tr>
              <th>Id</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>More actions</th>
            </tr>
          </thead>
          <tbody>
            {data?.map((v, i) => {
              return (
                <tr key={i + 1}>
                  <td>{v.id}</td>
                  <td>{v.name}</td>
                  <td>{v.email}</td>
                  <td>{v.phone}</td>
                  <td>
                    <NavLink to={`/read/${v.id}`}>Read</NavLink>
                    <NavLink to={`/update/${v.id}`}>Update</NavLink>
                    <NavLink onClick={(e) => handleDeleteData(v.id)}>
                      Delete
                    </NavLink>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </article>
    </div>
  );
};

export default Home;
function handleDeleteData(id) {
  let confirm = window.confirm("Are you sure?Do you want to delete?");
  if (confirm) {
    axios.delete("http://localhost:3000/users/" + id).then(
      (d) => {
        window.location.reload();
      },
      (e) => e
    );
  }
}
