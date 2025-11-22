import React from 'react'
import { Outlet ,Link} from 'react-router-dom'

const Dashboard = () => {
  return (
    <div>
      <h1>Dashboard</h1>
      <main className="dashboard-content">
        <ul>
          <li>         
          <Link to={{
            pathname:"/",
            search:"",//! a string of query string parameter
            state:{name:"mansi"},
            hash:"",//^ prefix or suffix with hash in url
          }} 
            // to="/" 
            // className={({isActive})=>(isActive?"active":"")}
            >PRODUCTS
          </Link>
          <Link
            to={{
            pathname:"/users",
            search:"?sort=name",
            state:{name:"priya"},
            hash:"#hash",
          }}  
            // to="/users" className={({isActive})=>(isActive?"active":"")}
            >USERS
          </Link>
          <Link
            to={{
            pathname:"/players",
            search:"?sort=players",
            state:{name:"sachin"},
            hash:"#hash",
          }}  
              // to="/players" className={({isActive})=>(isActive?"active":"")}
              >Players
          </Link>
          
          </li>
          {/* <Link to="/" state={{name:"mansi",company:"qspiders",salary:20000}}>USERS</Link>
          <Link to="/products" state={{name:"priya",company:"deloitte",city:"mumbai"}}>PRODUCTS</Link>
          <Link to="/players" state={{name:"riya",company:"deloitte",city:"bangalore"}}>PLAYERS</Link>     */}
        </ul>
      </main>
      <Outlet/>
    </div>
  )
}

export default Dashboard
