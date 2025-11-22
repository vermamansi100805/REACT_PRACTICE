import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
const Create = () => {
  let navigate = useNavigate();
  let [formData, setFormData] = useState({
    name: "",
    id: "",
    email: "",
    phone: "",
  });
  let handleChange = (e) => {
    let { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  let handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    axios.post("http://localhost:3000/users", formData).then(
      (d) => {
        navigate("/");
      },
      (e) => e
    );
  };
  return (
    <div className="form-container">
      <div className="sub-form">
        <form onSubmit={handleSubmit} className="form-control">
          <h1>Add data</h1>
          <input
            type="number"
            name="id"
            id="id"
            placeholder="Enter ID"
            onChange={handleChange}
            value={formData.id}
          />
          <input
            type="text"
            name="name"
            id="name"
            placeholder="Enter Name"
            onChange={handleChange}
            value={formData.name}
          />
          <input
            type="email"
            name="email"
            id="email"
            placeholder="Enter Email"
            onChange={handleChange}
            value={formData.email}
          />
          <input
            type="text"
            name="phone"
            id="phone"
            placeholder="Enter Phone"
            onChange={handleChange}
            value={formData.phone}
          />
          <button type="submit" className="btn-submit">
            Add data
          </button>
        </form>
      </div>
    </div>
  );
};

export default Create;
