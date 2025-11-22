import React from 'react';
import { withFormHandling } from '../../hoc/withFormHandling';

const Login = ({ handleChange, handleSubmit, errors, values }) => {
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="email"
          placeholder="Enter email"
          value={values.email}
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={values.password}
          onChange={handleChange}
        />
        <input
          type="text"
          name="company"
          placeholder="Enter company"
          value={values.company}
          onChange={handleChange}
        />
        <button>Submit</button>
      </form>
    </div>
  );
};

export default withFormHandling(Login);
