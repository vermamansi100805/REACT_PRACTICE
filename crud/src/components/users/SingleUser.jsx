import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import useFetchUser from "./../../hooks/UserHook";
import Moment from "moment";
import Spinner from "../../pages/spinner/Spinner";
const SingleUser = () => {
  let { fetchSingleUser, users } = useFetchUser();
  let { id } = useParams();
  useEffect(() => {
    fetchSingleUser(id);
  }, [id]);
  console.log(users.singleUser);
  //   let { email, avatar, createdAt, updatedAt, role, name } = singleUser;
  return (
    <>
      {users.singleUser === null ? (
        <Spinner />
      ) : (
        <div className="course_details">
          <header>
            <Link to={`/edit/${id}`} className="edit btn-help">
              Edit
            </Link>
            <Link to="/" className="delete btn-help">
              Delete
            </Link>
            <Link to="/users" className="back btn-help">
              Back
            </Link>
            <h2>{users?.singleUser?.name}</h2>
          </header>
          <main>
            <p>
              <span>Email:</span>
              <span>{users?.singleUser?.email}</span>
            </p>
            <p>Role: {users?.singleUser?.role}</p>
          </main>
          <footer>
            <span className="date_create">Course Created At</span>
            <span>
              <strong>{Moment(users?.singleUser?.createdAt).fromNow()}</strong>
            </span>
          </footer>
        </div>
      )}
    </>
  );
};

export default SingleUser;
