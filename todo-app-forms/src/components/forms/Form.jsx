import React from 'react'
const Form = ({course,trainer,handleChange,handleSubmit}) => {
  return (
    <div className='form'>
        <form onSubmit={handleSubmit}>
            <div className="form-group">
                <label htmlFor="course">course</label>
                <input type="text" name="course" placeholder="enter course" required value={course} onChange={handleChange} />
            </div>
            <div className="form-group">
                <label htmlFor="trainer">trainer</label>
                <input type="text" name="trainer" placeholder="enter trainer" required value={trainer} onChange={handleChange}/>
            </div>
            <button>Submit</button>
        </form>
    </div>
  )
}

export default Form
