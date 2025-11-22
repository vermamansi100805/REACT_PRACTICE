import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// import axios from 'axios';
import courseServices from '../services/CourseService'
import toast from 'react-hot-toast';


// console.log(axios);
const CreateCourse = () => {
  let navigate = useNavigate();
  let [state,setState] = useState({
    title:"",
    trainer:"",
    description:"",
    createdAt:"",
    isLoading:false
  });
  // console.log(service.createService());
  let {title,trainer,isLoading,description,createdAt} = state;
  let handleChange = (e) =>{
    let{name,value} = e.target;
    setState({...state,[name]:value})
  };
  let handleSubmit = async (e) =>{
    e.preventDefault();
    let payload = {title,trainer,description,createdAt};
    // let data = await axios.post("http://localhost:3000/courses",payload);
    // console.log(data);
     courseServices.createService(payload)
    //! built in window fetch api with post
    // let {data} = await window.fetch("http://localhost:5000/courses",{
    //   method:"POST",
    //   headers:{
    //     "Content-Type":"application/json"
    //   },
    //   body:JSON.stringify(payload)
    // })
    toast.success("successfully course has been created")
    navigate('/')
    try{
      console.log(payload);
    }
    catch(error){
      console.log(error);
    }
  }
  return (
    <section className='content'>
    <main className="authBlock">
     <h1>Create Course</h1>
     <form className='form-container' onSubmit={handleSubmit}>
      <div className="form-group">
      <label htmlFor="title">CourseTitle</label>
      <input type="text" name="title" id="title" value={title} onChange={handleChange} required placeholder="Enter title" />
      </div>
      <div className="form-group">
      <label htmlFor="trainer">Trainer</label>
      <input type="text" name="trainer" id="trainer" value={trainer} onChange={handleChange} required placeholder="Enter trainer name" />
      </div>
       <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea name="description" id="description" value={description} onChange={handleChange}></textarea>
       </div>
       <div className="form-group">
        <label htmlFor="createdAt">CreatedAt</label>
        <input type="date" name="createdAt" id="createdAt" value={createdAt} onChange={handleChange} />
       </div>
      <div className="form-group">
        <button>{isLoading ? "loading" : "CreateCourse"}</button>
      </div>
     </form>
    </main>
    </section>
  )
}

export default CreateCourse