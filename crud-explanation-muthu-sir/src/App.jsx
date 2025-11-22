import React from "react";
import Home from "./Home";
import Read from "./Read";
import Update from "./Update";
import { Routes, Route } from "react-router-dom";
import Create from "./Create";
const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/read/:userId" element={<Read />} />
        <Route path="/update/:userId" element={<Update />} />
        <Route path="/add" element={<Create />} />
      </Routes>
    </>
  );
};

export default App;
