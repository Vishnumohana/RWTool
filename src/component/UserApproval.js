import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Pagination from "./Pagination";

const UserApproval = () => {
  const requests = [
    { id: 1, name: "John Smith", group: "Wealth Management", date: "15 Aug 2025" },
    { id: 2, name: "Priya K.", group: "Investments", date: "14 Aug 2025" },
    { id: 3, name: "Arjun Mehta", group: "Client Portfolio", date: "12 Aug 2025" },
  ];

    const [currentPage, setCurrentPage] = useState(1);
    const requestsPerPage = 5;
  
    const indexOfLast = currentPage * requestsPerPage;
    const indexOfFirst = indexOfLast - requestsPerPage;
    const currentRequests = requests.slice(indexOfFirst, indexOfLast);
  
    const totalPages = Math.ceil(requests.length / requestsPerPage);

  return (
    <div className="p-4">
      {/* Page Title */}
      <h3 className="fw-bold mb-4">User Access Request</h3>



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
              {currentRequests.map((req) => (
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

      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage}></Pagination>
    </div>
  );
};

export default UserApproval;
