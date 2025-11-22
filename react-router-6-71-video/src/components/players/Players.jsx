import React, { Fragment, useState } from 'react';
import PLAYERS from '../../players.json';

const Players = () => {
  // Access the array inside the "Players" key
  const [state, setState] = useState(PLAYERS.Players);

  return (
    <div>
      <h1>All Indian Cricket Players List</h1>
      <div className="users" style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {state.length > 0 ? (
          state.map(player => (
            <Fragment key={player.id}>
              <div className="container" style={{ textAlign: 'center' }}>
                <figure>
                  <picture>
                    <img
                      src={player.photo}
                      alt={player.name}
                      height={150}
                      width={150}
                      style={{ borderRadius: '50%' }}
                    />
                  </picture>
                  <figcaption>{player.name}</figcaption>
                  <p>Runs: {player.runs}</p>
                </figure>
              </div>
            </Fragment>
          ))
        ) : (
          <p>No players found</p>
        )}
      </div>
    </div>
  );
};

export default Players;
