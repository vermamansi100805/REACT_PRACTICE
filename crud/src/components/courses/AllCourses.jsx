import { useState,useEffect} from 'react';
import Course from './Course';
import Spinner from './../../pages/spinner/Spinner';
import courseServices from '../../services/CourseService';
import SearchCourses from '../searchFilter/SearchCourses';

const AllCourses = () => {
  let [state,setState] = useState(null);
  let [searchTerm,setSearchTerm] = useState("")
  let fetchCourses = async () =>{
    let data = await courseServices.fetchService();
    // let {data} = await axios.get("http://localhost:5000/courses");
    setState(data);
  };
  let handleSearch = (term) =>{
    setSearchTerm(term)
  }
  useEffect(()=>{
    fetchCourses();
  },[])
  let FilteredCourse = state?.filter(val =>{
    if(searchTerm === ""){
      return val;
    }else if(val.title.toLowerCase().includes(searchTerm.toLowerCase())){
      return val;
    }
  }).map(course => <Course key={course.id}{...course}/>)
  return (
    <>
    <SearchCourses handleSearch = {handleSearch}/>
    <h1>All Course</h1>
      <div className="courses">
      {state === null ? <Spinner/>:FilteredCourse}
    </div>
    </>
  )
};

export default AllCourses