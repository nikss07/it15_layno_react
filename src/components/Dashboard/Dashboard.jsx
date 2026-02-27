import React, { useState } from 'react';
import './Dashboard.css';

const Dashboard = () => {
  const [user] = useState({ name: "Alex Rivera", role: "Administrator" });

  return (
    <div className="dashboard-wrapper">
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div className="logo">
          <div className="logo-icon">V</div>
          <span>VANTAGE</span>
        </div>
        
        <nav className="nav-menu">
          <a href="#" className="active">Overview</a>
          <a href="#">Analytics</a>
          <a href="#">Customers</a>
          <a href="#">Settings</a>
        </nav>

        <div className="sidebar-footer">
          <button className="logout-btn">Log Out</button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        <header className="top-header">
          <div className="search-bar">
            <input type="text" placeholder="Search data..." />
          </div>
          <div className="user-profile">
            <div className="user-info">
              <span className="user-name">{user.name}</span>
              <span className="user-role">{user.role}</span>
            </div>
            <div className="avatar">AR</div>
          </div>
        </header>

        <section className="dashboard-grid">
          {/* Stats Cards */}
          <div className="stat-card">
            <p>Total Revenue</p>
            <h3>$42,850</h3>
            <span className="trend positive">+12.5%</span>
          </div>
          <div className="stat-card">
            <p>Active Users</p>
            <h3>2,420</h3>
            <span className="trend positive">+5.2%</span>
          </div>
          <div className="stat-card">
            <p>New Leads</p>
            <h3>154</h3>
            <span className="trend negative">-2.1%</span>
          </div>

          {/* Large Content Area (Simulated Table/Chart) */}
          <div className="content-box wide">
            <h4>Recent Activity</h4>
            <div className="table-placeholder">
              <div className="row"><span>Inv #1024</span><span>$1,200</span><span className="status paid">Paid</span></div>
              <div className="row"><span>Inv #1025</span><span>$850</span><span className="status pending">Pending</span></div>
              <div className="row"><span>Inv #1026</span><span>$2,100</span><span className="status paid">Paid</span></div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;