import React, { useEffect } from 'react'
import { useState } from 'react'
import { useNavigate,useParams } from 'react-router-dom';
import axios  from 'axios';
import courseServices from '../../services/CourseService';
import toast from 'react-hot-toast';
const EditCourse = () => {
    let navigate = useNavigate();
    let {id} = useParams();
    let [state,setState] = useState({
            title:"",
            trainer:"",
            description:"",
            createdAt:"",
            isLoading:false,
    });
    let {title,trainer,isLoading,description,createdAt} = state;
    useEffect(()=>{
        let fetchCourse = async () =>{
            try {
                let data =  await courseServices.fetchId(id)
                setState(prev => ({...prev, ...data}))
            } catch (error) {
                console.log(error)
            }
    };
        fetchCourse();
    },[id])
    let handleChange = e=>{
        let {name,value} = e.target;
        setState({...state,[name]:value});
    }
    let handleSubmit = async e =>{
        e.preventDefault();
        try{
            let payload = {title,trainer,description};
            await courseServices.updateService(id,payload);
            toast.success("Course has been updated successfully")
            navigate("/")
        }catch(error){
            console.log(error)
        }
    }
  return (
    <section className="content">
    <main className='authBlock'>
        <h1>Update Course</h1>
        <form onSubmit={handleSubmit}>
            <div className='form-group'>
                <label htmlFor="title">Title</label>
                <input type="text" name="title" 
                value={title} onChange={handleChange} required placeholder='enter title' />
            </div>
            <div className='form-group'>
                <label htmlFor="trainer">Trainer</label>
                <input type="text" name="trainer" 
                value={trainer} onChange={handleChange} required placeholder='enter trainer' />
            </div>
            <div className='form-group desc_block'>
                <label htmlFor="description">description</label>
                <textarea name="description"  rows={2} cols={10}
                value={description} onChange={handleChange} required ></textarea>
            </div>
            <div className='form-group at'>
                <label htmlFor="createdAt">Course Created at</label>
                <input type="date" name="createdAt"
                value={createdAt} onChange={handleChange} required placeholder='enter date' />
            </div>
            <div className="form-group1">
                <button>{isLoading?"loading":"Update Course"}</button>
            </div>
        </form>
    </main>
    </section>
  )
}

export default EditCourse
