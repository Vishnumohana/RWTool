import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const UserApproval = () => {
  const requests = [
    { id: 1, name: "John Smith", group: "Wealth Management", date: "15 Aug 2025" },
    { id: 2, name: "Priya K.", group: "Investments", date: "14 Aug 2025" },
    { id: 3, name: "Arjun Mehta", group: "Client Portfolio", date: "12 Aug 2025" },
  ];

  return (
    <div className="p-4">
      {/* Page Title */}
      <h3 className="fw-bold mb-4">User Access Request</h3>

      {/* Search Bar */}
      <div className="mb-3">
        <input
          type="text"
          className="form-control shadow-sm"
          placeholder="Search..."
          style={{ maxWidth: "300px" }}
        />
      </div>

      {/* Requests Table */}
      <div className="card shadow-sm border-0">
        <div className="card-body p-0">
          <table className="table align-middle mb-0">
            <thead className="bg-light">
              <tr>
                <th className="px-4">User Name</th>
                <th>Group Requested</th>
                <th>Requested Date</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((req) => (
                <tr key={req.id}>
                  <td className="px-4">{req.name}</td>
                  <td>{req.group}</td>
                  <td>{req.date}</td>
                  <td className="text-center">
                    <button
                      className="btn btn-sm text-white me-2"
                      style={{ backgroundColor: "#7b61ff" }}
                    >
                      Approve
                    </button>
                    <button className="btn btn-sm btn-outline-secondary">Reject</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Approve All Button */}
      <div className="text-center mt-4">
        <button
          className="btn text-white px-4 py-2"
          style={{ backgroundColor: "#7b61ff" }}
        >
          Approve All
        </button>
      </div>
    </div>
  );
};

export default UserApproval;
