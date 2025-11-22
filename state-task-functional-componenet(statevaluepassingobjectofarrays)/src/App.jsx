import React, { Fragment, useState } from 'react';
import JSON from './data.json'; // ✅ your local JSON file

const App = () => {
  let [state, setState] = useState({
    courses: JSON,
  });

  console.log(state);

  return (
    <section id="courseBlock">
      <article>
        <main>
          <header>
            <h2>List of Courses</h2>
          </header>
          <aside className="container">
            {state.courses.map((course) => (
              <div className="list" key={course.course_id}>
                <h2>{course.course_name}</h2>

                <p>
                  <span>Branch:</span> <span>{course.branch}</span>
                </p>

                <p>
                  <span>Duration:</span> <span>{course.duration} months</span>
                </p>

                <p>
                  <span>Price:</span> <span>&#8377; {course.price}</span>
                </p>

                <p>
                  <span>Trainers:</span>
                  <div className="trainer">
                    {course.trainers.map((trainer, index) => (
                      <Fragment key={index}>
                        <p>{trainer}</p>
                      </Fragment>
                    ))}
                  </div>
                </p>

                <span className="headings">Frontend Technologies:</span>
                <div className="c">
                  {course.course_details.frontend.map((front, i) => (
                    <Fragment key={i}>
                      <span>{front ? front.slice(0, 5) + '...' : 'N/A'}</span>
                    </Fragment>
                  ))}
                </div>

                <span className="headings">Backend Technologies:</span>
                <div className="c">
                  {course.course_details.backend.map((back, i) => (
                    <Fragment key={i}>
                      <span>{back}</span>
                    </Fragment>
                  ))}
                </div>

                <span className="headings">Database Technologies:</span>
                <div className="c">
                  {course.course_details.database.map((db, i) => (
                    <Fragment key={i}>
                      <span>{db}</span>
                    </Fragment>
                  ))}
                </div>

                <div className="btn-group">
                  <button>Apply</button>
                </div>
              </div>
            ))}
          </aside>
        </main>
      </article>
    </section>
  );
};

export default App;
