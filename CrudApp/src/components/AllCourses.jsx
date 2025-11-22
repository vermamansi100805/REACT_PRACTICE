// import axios from "axios";
import { useContext, useEffect, useState } from "react"
import Spinner from "./Spinner";
import Course from "./Course";
import courseServices from "../services/CourseService";
import SearchCourses from "./searchFilter/SearchCourses";
import { usercontextApi } from "../context/UserContext";
const AllCourses = () => {
  let {users,fetchUsers} = useContext(usercontextApi);
  console.log(users);
  let [state,setState] = useState(null);
  let[searchTerm,setSearchTerm] = useState("");
  let fetChingData = async ()=>{
    // let {data }= await axios.get("http://localhost:3000/courses");
    // console.log(data);
    let data = await courseServices.fetchService();
    // console.log(data);
    setState(data);
  };
  useEffect(()=>{
    fetChingData();
    fetchUsers();
  },[]);
  let handleSearch = (term) =>{
    // console.log(term);
    setSearchTerm(term);
      console.log(searchTerm);
  };
  let FilteredCourse = state?.filter((val) =>{
    if(searchTerm === ""){
      return val;
    }
    else if(val.title.toLowerCase().includes(searchTerm.toLowerCase())){
      return val;
    }
  }).map((course) => <Course key={course.id} {...course}/>);
  return (
   <>
   <SearchCourses handleSearch={handleSearch}/>
   <h2 style={{color:"red"}}>All Courses</h2>
   <div className="courses">
      {
        state === null ? <Spinner/> : FilteredCourse 
      }
   </div>
   </>
  )
}

export default AllCourses