import { useLocation ,Link,useNavigate} from 'react-router-dom'
import axios from 'axios';
import courseServices from './../../services/CourseService';
const CourseDetails = () => {
  let  navigate = useNavigate();
  let {
    state:{id,title,trainer,description,createdAt},
  }=useLocation();
  let deleteCourse = async(id) =>{
    if (window.confirm()===true) {
      await courseServices.deleteService(id)
      // await axios.delete(`http://localhost:5000/courses/${id}`);
      window.location.assign("/")
    }else{
      navigate("/")
    }
  }
  return (
    <div className='course_details'>
      <header>
        <Link to={`/edit/${id}`} className='edit btn-help'>Edit</Link>
        <Link to="/" className='delete btn-help' onClick={()=>deleteCourse(id)}>Delete</Link>
        <Link to="/" className='back btn-help'>Back</Link>
        <h2>{title}</h2>
      </header>
      <main>
        <p>
          <span>Trainer:</span>
          <span>{trainer}</span>
        </p>
        <p>{description}</p>
      </main>
      <footer>
        <span className="date_create">
          Course Created At
        </span>
        <span>
          <strong>{createdAt}</strong>
        </span>
      </footer>
    </div>
  )
}

export default CourseDetails
