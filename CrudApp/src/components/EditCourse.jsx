import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
// import axios from 'axios';
// import AxiosInstances from '../AxiosInstance/axiosInstance';
import courseServices from '../services/CourseService';
import toast from 'react-hot-toast';
// console.log(axios);
const EditCourse = () => {
  let navigate = useNavigate();
  let {id} = useParams();
  console.log(id);
  let [state,setState] = useState({
    title:"",
    trainer:"",
    description:"",
    updatedAt:"",
    isLoading:false
  });
  let {title,trainer,isLoading,description,createdAt,updatedAt} = state;
  useEffect(()=>{
    let fetchCourse = async()=>{
    // let {data} = await axios.get(`http://localhost:3000/courses/${id}`);
    // console.log(data);
    let data = await courseServices.fetchId(id)
    setState(data)
  };
    fetchCourse()
  },[id])
  let handleChange = (e) =>{
    let{name,value} = e.target;
    setState({...state,[name]:value})
  };
  let handleSubmit = async (e) =>{
    e.preventDefault();
    let payload = {title,trainer,description,createdAt,updatedAt};
    try{
      // let data = await axios.put(`http://localhost:3000/courses/${id}`,payload);
      // console.log(data);
       //console.log(payload);
      await courseServices.updateService(id,payload);
      toast.success("Course has been ipdated successfully");
      navigate('/');
    }
    catch(error){
      console.log(error);
    }
  }
  return (
    <section className='content'>
    <main className="authBlock">
     <h1>Update Course</h1>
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
        <button>{isLoading ? "loading" : "UpdateCourse"}</button>
      </div>
     </form>
    </main>
    </section>
  )
}

export default EditCourse