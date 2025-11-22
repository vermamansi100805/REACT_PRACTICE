import { Link, useLocation, useNavigate } from 'react-router-dom'
import Moment from 'moment';
// import axios from 'axios';
import courseServices from '../services/CourseService';
const CourseDetails = () => {
    let {state:{id,title,trainer,description,createdAt}} = useLocation();
    let navigate = useNavigate();
    console.log(location);
    // console.log(Moment(createdAt).fromNow());
    let DeleteCourse = async (id)=>{
      if(window.confirm() === true){
        // await axios.delete(`http://localhost:3000/courses/${id}`);
        await courseServices.deleteService(id);
        navigate("/");
      // window.location.assign("/");///!force refresh to clean cache
      }
      else{
        navigate("/")
      }

    }
  return (
    <div className='courseDetails'>
       <header>
        <Link to={`/edit/${id}`} className='edit btn-style'>Edit</Link>
        <Link to="/" className='delete btn-style' onClick={()=>{DeleteCourse(id)}}>Delete</Link>
        <Link to="/" className='back btn-style'>Back</Link>
        <h2>{title}</h2>
       </header>
       <main>
        <p>
            <span>Trainer: </span>
            <span>{trainer}</span>
        </p> <br />
        <p>Description: {description}</p>
       </main>
       {/* <footer>{Moment(createdAt).format(111)}</footer> */}
       <footer>
        <span className='date_create'>
            Course Created At:
        </span> &nbsp;&nbsp;
        <span>
            <strong>{Moment(createdAt).fromNow()}</strong>
        </span>
       </footer>
    </div>
  )
}

export default CourseDetails