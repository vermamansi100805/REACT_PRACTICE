import React, { Component, Fragment } from 'react'

export default class App extends Component {
  state = {
    courses:[
      {
        course_id:1,
        course_name:"mernstack",
        duration:4,
        trainers:["mansi","rajat","abhishek","yallesh","dashwath"],
        price:50000,
        branch:'Thane',
        course_details:{
          frontend:["html","css","js","react","redux","redux-toolkit","react-query","bootstrap","tailwind css"],
          backend:["nodejs","expressjs","mongoose","restApi","graphQl"],
          database:["mongodb","mysql","postgreSql"],
          tools:["git","github","jenkins","linux","aws"]
        }
      },
      {
        course_id:2,
        course_name:"javaFullstack",
        duration:5,
        trainers:["mansi","rajat","abhishek","yallesh","dashwath"],
        price:50000,
        branch:'Thane',
        course_details:{
          frontend:["html","css","js","react","redux",,"redux-toolkit","react-query","bootstrap","tailwind css"],
          backend:["java","spring","springboot","restApi","graphQl"],
          database:["mongodb","mysql","postgreSql"],
          tools:["git","github","jenkins","linux","aws"]
        }
      },
      {
        course_id:3,
        course_name:"pythonFullstack",
        duration:4,
        trainers:["mansi","rajat","abhishek","yallesh","dashwath"],
        price:50000,
        branch:'Thane',
        course_details:{
          frontend:["html","css","js","react","redux","redux-toolkit","react-query","bootstrap","tailwind css"],
          backend:["python","django","flask","restApi","graphQl"],
          database:["mongodb","mysql","postgreSql"],
          tools:["git","github","jenkins","linux","aws"]
        }
      }
    ]
  }
  render() {
    let {courses} = this.state;
    return (
      <section id="courseBlock">
        <article>
          <main>
            <header>
              <h2>List of Courses</h2>
            </header>
            <aside className='container'>
              {
                this.state.courses.map((course)=>{
                 return(
                      <div className="list" key={course.id}>
                        <h2>{course.course_name}</h2>
                        <p>
                          <span>Branch:</span>
                          <span>{course.branch}</span>
                        </p>
                        <p>
                          <span>Duration:</span>
                          <span>{course.duration + " " + "months"}</span>
                        </p>
                        <p>
                          <span>Price:</span>
                          <span> &#8377; {course.price}</span>  
                        </p>
                        <p>
                          <span>Trainers:</span>
                          <div className='trainer'>
                            {course.trainers.map((trainer,index)=>{
                              return (<Fragment key={index+1}>
                                      <p>{trainer}</p>
                                    </Fragment>
                              );
                            }
                            )}
                          </div>
                        </p>
                        <span className='headings'>Frontend Technologies:</span>
                        <div className='c'>
                         {course.course_details.frontend.map((front,i)=>{
                            return (
                              <Fragment key={i+1}>
                                  <span>{front.slice(0,5) + "..."}</span>
                              </Fragment>
                            );
                         })}   
                      </div>
                      <span className='headings'>Backend Technologies:</span>
                      <div className='c'>
                         {course.course_details.backend.map((back,i)=>{
                            return (
                              <Fragment key={i+1}>
                                  <span>{back}</span>
                              </Fragment>
                            );
                         })}   
                      </div>
                      <span className='headings'>Database Technologies:</span>
                      <div className='c'>
                         {course.course_details.database.map((db,i)=>{
                            return (
                              <Fragment key={i+1}>
                                  <span>{db}</span>
                              </Fragment>
                            );
                         })}   
                      </div>
                      <div className="btn-group">
                        <button>apply</button>
                      </div>                                              
                    </div> 
                 );   
              })}
            </aside>
          </main>
        </article>       
      </section>
    );
  }
}
