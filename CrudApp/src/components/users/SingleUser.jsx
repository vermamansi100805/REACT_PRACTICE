import { useParams } from "react-router-dom";
import { useEffect, useContext } from "react";
import { usercontextApi } from "../../context/UserContext";
import Spinner from "../Spinner";

const SingleUser = () => {
  let { id } = useParams();
  let { singleUser, fetchSingleUser, isLoading } = useContext(usercontextApi);

  useEffect(() => {
    fetchSingleUser(id);
  }, [id]);

  if (isLoading || !singleUser) {
    return <Spinner />;
  }

  return (
    <section className="singleUserBlock">
      <header>
        <h2>User Details</h2>
      </header>
      <article style={{display:"flex"}}>
        <img src={singleUser.avatar} alt={singleUser.name} />
        <p><strong>ID:</strong> {singleUser.id}</p>
        <p><strong>Name:</strong> {singleUser.name}</p>
        <p><strong>Email:</strong> {singleUser.email}</p>
        <p><strong>Role:</strong> {singleUser.role}</p>
      </article>
    </section>
  );
};

export default SingleUser;
