import React from 'react';
// import PropTypes from 'prop-types';

const Child1 = ({ name, company, salary }) => {
  return (
    <div>
      <h1>{name || "Namrata"}</h1>
      <p>{company || "Testyantra"}</p>
      <p>{salary || 14567890}</p>
    </div>
  );
};
//! propsTypes and defaultProps will not work beacause it is depricated
// Child1.propTypes = {
//   name: PropTypes.string.isRequired,
//   company: PropTypes.string,
//   salary: PropTypes.number,
// };

// Child1.defaultProps = {
//   salary: 0,
// };

export default Child1;
