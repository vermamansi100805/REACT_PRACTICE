import React from 'react';
import { withFetch } from '../../hoc/Hoc';

const Profile = ({ data, loading, error }) => {
  if (loading || data === null) return <p>...loading</p>;
  if (error) return <p>Error loading data.</p>;

  return (
    <ul>
      {data.map((user) => (
        <li key={user.id}>
          <img src={user.avatar_url} alt={user.login} height={200} width={200} />
          <h2>{user.login}</h2>
        </li>
      ))}
    </ul>
  );
};

export default withFetch(Profile);
