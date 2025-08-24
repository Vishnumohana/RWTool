import { FaUsers, FaClipboardList, FaLayerGroup, FaBell } from "react-icons/fa";

const Dashboard = () => {
  return (
    <div>
      {/* Metrics Section */}
      <h5 className="mb-3 fw-bold">Key Metrics</h5>
      <div className="row mb-4">
        <div className="col-md-4">
          <div className="card text-center p-3 shadow bg-light border-0 metric-card">
            <FaUsers size={28} className="mb-2 text-primary" />
            <h6>Total Users</h6>
            <h3>4</h3>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card text-center p-3 shadow bg-light border-0 metric-card">
            <FaClipboardList size={28} className="mb-2 text-warning" />
            <h6>Pending Requests</h6>
            <h3>3</h3>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card text-center p-3 shadow bg-light border-0 metric-card">
            <FaLayerGroup size={28} className="mb-2 text-danger" />
            <h6>Groups</h6>
            <h3>2</h3>
          </div>
        </div>
      </div>

      {/* Activity + Notifications */}
      <div className="row">
        <div className="col-md-8">
          <h6 className="fw-bold">Recent Activity</h6>
          <ul className="list-group shadow-sm">
            <li className="list-group-item">
              <strong>user123</strong> – Requested access to Wealth group <br />
              <small>2 minutes ago</small>
            </li>
            <li className="list-group-item">
              <strong>client456</strong> – Updated profile information <br />
              <small>15 minutes ago</small>
            </li>
            <li className="list-group-item">
              <strong>admin789</strong> – Approved compliance request <br />
              <small>1 hour ago</small>
            </li>
            <li className="list-group-item">
              <strong>user234</strong> – Joined Risk Management group <br />
              <small>3 hours ago</small>
            </li>
          </ul>
        </div>
        <div className="col-md-4">
          <h6 className="fw-bold">Notification</h6>
          <div className="card p-3 shadow-sm bg-white border-0">
            <FaBell className="me-2 text-warning" /> New request pending approval
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
