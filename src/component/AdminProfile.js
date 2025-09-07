import React from "react";
import { FaUser } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/Profile.css";

const AdminProfile = () => {
  return (
    <div className="container mt-4">
      <h2 className="mb-2">Admin Profile</h2>
      <p className="text-muted mb-4">c
        Manage your account settings and preferences.
      </p>

      <div className="row">
        {/* Profile Info Section */}
        <div className="col-md-8">
          <div className="card p-4 mb-4 shadow-sm">
            <div className="d-flex align-items-center mb-4">
              <div className="admin-avatar me-3">
                <FaUser />
              </div>
              <div>
                <h5 className="mb-1">John Doe</h5>
                <small className="text-muted">admin@domain.com</small>
              </div>
            </div>

            <form>
              <div className="row mb-3">
                <div className="col-md-6">
                  <label className="form-label">Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value="John Doe"
                    readOnly
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    value="admin@domain.com"
                    readOnly
                  />
                </div>
              </div>

              <div className="row mb-3">
                <div className="col-md-6">
                  <label className="form-label">Role</label>
                  <input
                    type="text"
                    className="form-control"
                    value="System Administrator"
                    readOnly
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Department</label>
                  <input
                    type="text"
                    className="form-control"
                    value="IT Security"
                    readOnly
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="form-label">Phone Number</label>
                <input
                  type="text"
                  className="form-control"
                  value="+1 (555) 123-4567"
                  readOnly
                />
              </div>

              <div className="d-flex gap-2">
                <button type="button" className="btn btn-secondary">
                  Edit
                </button>
                <button type="button" className="btn btn-primary">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Change Password Section */}
        <div className="col-md-4">
          <div className="card p-4 shadow-sm">
            <h5 className="mb-3">Change Password</h5>
            <form>
              <div className="mb-3">
                <label className="form-label">Current Password</label>
                <input type="password" className="form-control" />
              </div>
              <div className="mb-3">
                <label className="form-label">New Password</label>
                <input type="password" className="form-control" />
              </div>
              <div className="mb-3">
                <label className="form-label">Confirm Password</label>
                <input type="password" className="form-control" />
              </div>
              <button type="submit" className="btn btn-success w-100">
                Update Password
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminProfile;
