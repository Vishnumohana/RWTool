import React from "react";
import { Outlet, Link } from "react-router-dom";
import { FaUser, FaUsers, FaBell, FaCog, FaLayerGroup, FaClipboardList, FaSearch } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/Dashboard.css";

const Layout = () => {
  return (
    <div className="d-flex">
      {/* Sidebar */}
      <div className="bg-primary text-white p-3 vh-100 sidebar" style={{ width: "250px" }}>
        <h4 className="mb-4">Logo</h4>
        <ul className="nav flex-column">
          <li className="nav-item mb-2">
            <Link to="/" className="nav-link text-white sidebar-link">
              <FaLayerGroup className="me-2" /> Dashboard
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link to="/user-approval" className="nav-link text-white sidebar-link">
              <FaUsers className="me-2" /> User Management
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link to="/groups" className="nav-link text-white sidebar-link">
            <FaUser className="me-2" /> Manage Groups
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link to="/approved" className="nav-link text-white sidebar-link">
                <FaClipboardList className="me-2" /> Approved Requests
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link to="/profile" className="nav-link white sidebar-link">
            <FaCog className="me-2"></FaCog> Profile
            </Link>
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-grow-1" style={{ backgroundColor: "#f8f9fa" }}>
        {/* Topbar */}
        <div className="d-flex justify-content-between align-items-center border-bottom px-4 py-4 bg-white topbar" style={{ margin: 0, minHeight: "80px" }}>
          <h5 className="m-0 fw-bold fs-4">Admin Dashboard</h5>
          <div>
            <FaSearch className="me-3" size={22} />
            <FaBell className="me-3" size={22} />
          </div>
        </div>

        {/* Dynamic Page Content */}
        <div className="p-4">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Layout;
