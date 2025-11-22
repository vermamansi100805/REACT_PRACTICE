import React, { Fragment } from 'react'
import Player from "./Player"

const AudioComp = ({ audioArr }) => {
  const handleClick = (val) => {
    const audio = new Audio(val);
    audio.play();
  };

  return (
    <article className='container'>
      {audioArr.map((audio, index) => (
        <Fragment key={index}>
          <Player data={audio} handleClick={() => handleClick(audio.link)} />
        </Fragment>
      ))}
    </article>
  );
};

export default AudioComp;
