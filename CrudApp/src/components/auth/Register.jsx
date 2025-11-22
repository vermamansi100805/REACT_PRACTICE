import { useState,useContext } from 'react';
import { useNavigate } from 'react-router-dom';
// import axios from 'axios';
import toast from 'react-hot-toast';
import { AuthContextApi } from '../../context/AuthContext';

// console.log(axios);
const Register = () => {
    let {signup}  = useContext(AuthContextApi);
  let navigate = useNavigate();
  let [state,setState] = useState({
    name:"",
    email:"",
    password:"",
    avatar:"",
    isLoading:false
  });
  // console.log(service.createService());
  let {name,email,password,avatar,isLoading} = state;
  let handleChange = (e) =>{
    let{name,value} = e.target;
    setState({...state,[name]:value})
  };
  let handleSubmit = async (e) =>{
    e.preventDefault();
    let payload = {name,email,password,avatar,isLoading};
    console.log(payload);
    // let data = await axios.post("http://localhost:3000/courses",payload);
    // console.log(data);
    //! built in window fetch api with post
    // let {data} = await window.fetch("http://localhost:5000/courses",{
    //   method:"POST",
    //   headers:{
    //     "Content-Type":"application/json"
    //   },
    //   body:JSON.stringify(payload)
    // })
    toast.success("successfully user has been registered")
    navigate('/login')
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
     <h1>Signup</h1>
     <form className='form-container' onSubmit={handleSubmit}>
      <div className="form-group">
      <label htmlFor="name">Name:</label>
      <input type="text" name="name" id="name" value={name} onChange={handleChange} required placeholder="Enter name" />
      </div>
      <div className="form-group">
      <label htmlFor="email">Email:</label>
      <input type="email" name="email" id="email" value={email} onChange={handleChange} required placeholder="Enter email" />
      </div>
       <div className="form-group">
        <label htmlFor="password">Password:</label>
        <input type="password" name="password" id="password" value={password} onChange={handleChange} required placeholder="Enter password" />
       </div>
       <div className="form-group">
        <label htmlFor="avatar">Avatar Url</label>
        <input type="url" name="avatar" id="avatar" value={avatar} onChange={handleChange} required placeholder='Enter avatar url'/>
       </div>
      <div className="form-group">
        <button>{isLoading ? "loading" : "Register"}</button>
      </div>
     </form>
    </main>
    </section>
  )
}

export default Register;
