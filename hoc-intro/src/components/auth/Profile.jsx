// import React from 'react'
// import Hoc from '../../hoc/Hoc'
// const Profile = ({profile}) => {
//   console.log(profile)
//   return (
//     <div>
//       <h1>{profile.name}</h1>
//     </div>
//   )
// }

// export default Hoc(Profile);

import React from 'react';
import withFetch from './hoc/Hoc'; // ✅ Corrected path

const Profile = ({ data, loading, error }) => {
  if (loading || data === null) {
    return <p>...loading</p>;
  }

  if (error) {
    return <p>Error loading data.</p>;
  }

  return (
    <ul>
      {data.length > 0 &&
        data.map((user) => (
          <li key={user.id}>
            <picture>
              <img
                src={user.avatar_url}
                alt={user.login}
                height={200}
                width={200}
              />
            </picture>
            <h2>{user.login}</h2>
          </li>
        ))}
    </ul>
  );
};

export default withFetch(Profile);
