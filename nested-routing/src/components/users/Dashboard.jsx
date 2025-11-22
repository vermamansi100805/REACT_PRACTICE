import React from 'react'
import { Outlet ,Link} from 'react-router-dom'

const Dashboard = () => {
  return (
    <div>
      <h1>Dashboard</h1>
      <main className="dashboard-content">
        <ul>
          <Link to="/">USERS</Link>
          <Link to="/products">PRODUCTS</Link>
        </ul>
      </main>
      <Outlet/>
    </div>
  )
}

export default Dashboard
