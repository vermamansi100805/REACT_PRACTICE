import { Fragment, useState } from "react";
import COUNTRY from './country.json';

let countries = COUNTRY;

const App = () => {
  let [state, setState] = useState({
    title: "",
    comment: "",
    gender: "",
    js_lib: "",
    country: "",
    price_range: 0,
    date: "",
    time: "",
    theme_color: "#000000",
    loading: false,
  });

  let [skills, setSkills] = useState([]);
  let { title, comment, gender, loading, js_lib, country, price_range, date, time, theme_color } = state;

  // handle text, select, radio, range, date, time, color change
  let handleChange = (e) => {
    let { name, value } = e.target;
    setState((prev) => ({ ...prev, [name]: value }));
  };

  // handle checkbox change
  const handleCheckbox = (e) => {
    let { value, checked } = e.target;
    if (checked) {
      setSkills((prev) => [...prev, value]);
    } else {
      setSkills((prev) => prev.filter((skill) => skill !== value));
    }
  };

  const handlerSubmit = (e) => {
    e.preventDefault();
    try {
      console.log({ ...state, skills });
      // Reset form
      setState({
        title: "",
        comment: "",
        gender: "",
        js_lib: "",
        country: "",
        price_range: 0,
        date: "",
        time: "",
        theme_color: "#000000",
        loading: false,
      });
      setSkills([]);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="container" >
      <form onSubmit={handlerSubmit}>
        {/* Title */}
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            type="text"
            placeholder="Enter title"
            id="title"
            name="title"
            value={title}
            onChange={handleChange}
          />
        </div>

        {/* Gender */}
        <div className="form-group">
          <label htmlFor="gender">Select gender:</label>
          <div>
            <input
              type="radio"
              name="gender"
              value="Female"
              checked={gender === "Female"}
              onChange={handleChange}
            /> Female
            <input
              type="radio"
              name="gender"
              value="Male"
              checked={gender === "Male"}
              onChange={handleChange}
            /> Male
            <input
              type="radio"
              name="gender"
              value="Others"
              checked={gender === "Others"}
              onChange={handleChange}
            /> Others
          </div>
        </div>

        {/* Skills */}
        <div className="form-group">
          <label htmlFor="skills">Select Skills:</label>
          <div>
            <input
              type="checkbox"
              name="skills"
              value="javascript"
              checked={skills.includes("javascript")}
              onChange={handleCheckbox}
            /> Javascript
            <input
              type="checkbox"
              name="skills"
              value="sql"
              checked={skills.includes("sql")}
              onChange={handleCheckbox}
            /> SQL
            <input
              type="checkbox"
              name="skills"
              value="python"
              checked={skills.includes("python")}
              onChange={handleCheckbox}
            /> Python
          </div>
        </div>

        {/* JS Libraries */}
        <div className="form-group">
          <label htmlFor="js_lib">Choose JavaScript library</label>
          <div>
            <select name="js_lib" value={js_lib} onChange={handleChange}>
              <option value="">--Select--</option>
              <option value="react">React</option>
              <option value="momentjs">Moment.js</option>
              <option value="jquery">jQuery</option>
            </select>
          </div>
        </div>

        {/* Country block */}
        <div className="form-group">
          <label htmlFor="country">Select Country</label>
          <select name="country" id="country" value={country} onChange={handleChange}>
            <option value="">--Select--</option>
            {countries?.map((item) => (
              <option key={item.code} value={item.code}>
                {item.country}
              </option>
            ))}
          </select>
        </div>

        {/* Price Range */}
        <div className="form-group">
          <label htmlFor="price_range">Price range: {price_range}</label>
          <input
            type="range"
            name="price_range"
            id="price_range"
            min={0}
            max={100}
            value={price_range}
            onChange={handleChange}
          />
        </div>

        {/* Date */}
        <div className="form-group">
          <label htmlFor="date">Select date</label>
          <input type="date" name="date" id="date" value={date} onChange={handleChange} />
        </div>

        {/* Time */}
        <div className="form-group">
          <label htmlFor="time">Select time</label>
          <input type="time" name="time" id="time" value={time} onChange={handleChange} />
        </div>

        {/* Theme Color */}
        <div className="form-group">
          <label htmlFor="theme_color">Select theme color</label>
          <input
            type="color"
            name="theme_color"
            id="theme_color"
            value={theme_color}
            onChange={handleChange}
          />
        </div>

        {/* Comment */}
        <div className="form-group">
          <label htmlFor="comment">Write your comment</label>
          <textarea
            name="comment"
            id="comment"
            cols={30}
            rows={5}
            value={comment}
            onChange={handleChange}
          ></textarea>
        </div>

        {/* Submit */}
        <div className="form-group">
          <button type="submit">{loading ? "Loading..." : "Submit"}</button>
        </div>
      </form>
    </div>
  );
};

export default App;
