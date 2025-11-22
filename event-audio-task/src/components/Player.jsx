import React from 'react'

const Player = ({ data, handleClick }) => {
  const { link, imgURL, movie_name } = data;

  return (
    <div>
      <h1>{movie_name}</h1>
      <figure>
        <picture>
          <img
            src={imgURL}
            alt={movie_name}
            width="200"
            style={{ cursor: 'pointer' }}
            onClick={() => handleClick(link)}
          />
        </picture>
      </figure>
    </div>
  );
};

export default Player;
