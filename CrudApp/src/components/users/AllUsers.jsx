// import { Link } from "react-router-dom";
// import { UseAllUsers } from "../../context/UserContext"
// import useFetchUser from "../../hooks/UserHook"
// import Spinner from "../Spinner";

// const AllUsers = () => {
//   let val= useFetchUser();
//   let {users,isLoading} = val;
//   console.log(users);
//   return (
//     <>
//       {
//         isLoading ? (
//           <Spinner/>
//         ) : (
//           <section className="userBlock">
//             <header>
//               <h2>All Users</h2>   
//             </header>
//             <article className="container">
//               <table>
//                 <thead>
//                   <tr>
//                     <th>Photo</th>
//                     <th>Id</th>
//                     <th>Name</th>
//                     <th>Email</th>
//                     <th>Role</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {
//                     users?.map((user)=>{
//                       return (
//                         <tr key={user.id}>
//                           <td><img src={user.avatar} alt={user.name} /></td>
//                           <td>{user.id}</td>
//                           <td>{user.name}</td>
//                           <td>{user.email}</td>
//                           <td>{user.role}</td>
//                           <td><Link to={`/users/${user.id}`} className="nav-link">View More</Link></td>
//                         </tr>
//                       )
//                     })
//                   }
//                 </tbody>
//               </table>
//             </article>
//           </section>
//         )
//       }
//     </>
//   )
// }

// export default AllUsers


import { Link } from "react-router-dom";
import useFetchUser from "../../hooks/UserHook";
import Spinner from "../Spinner";

const AllUsers = () => {
  let { users, isLoading } = useFetchUser();

  return (
    <>
      {isLoading ? (
        <Spinner />
      ) : (
        <section className="userBlock">
          <header>
            <h2>All Users</h2>
          </header>
          <article className="container">
            <table>
              <thead>
                <tr>
                  <th>Photo</th>
                  <th>Id</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {users.length > 0 ? (
                  users.map((user) => (
                    <tr key={user.id}>
                      <td><img src={user.avatar} alt={user.name} /></td>
                      <td>{user.id}</td>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.role}</td>
                      <td>
                        <Link to={`/users/${user.id}`} className="nav-link">
                          View More
                        </Link>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6">No Users Found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </article>
        </section>
      )}
    </>
  );
};

export default AllUsers;

