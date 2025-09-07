// src/GroupsManagement.js
import React, { useState } from "react";
import { FaPlus, FaChevronRight, FaChevronDown, FaTrash } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import Pagination from "./Pagination"; // ✅ Reusable Pagination

const NewGroups = () => {
  const [showModal, setShowModal] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState({});
  const [subGroups, setSubGroups] = useState([]); // only for modal UI
  const [currentPage, setCurrentPage] = useState(1);

  const DARK_BLUE = "#0B3D91";

  // Dummy placeholder groups (static for UI only)
  const groups = [
    {
      id: 1,
      name: "Wealth Group",
      path: "C:/Documents/Wealth",
      description: "Consists of wealth group reports",
      subGroups: [
        {
          id: 11,
          name: "Wealth India",
          path: "C:/Documents/Wealth/India",
          description: "Indian wealth management reports",
        },
        {
          id: 12,
          name: "Wealth Global",
          path: "C:/Documents/Wealth/Global",
          description: "Global wealth management reports",
        },
      ],
    },
    {
      id: 2,
      name: "Investment Group",
      path: "C:/Documents/Investments",
      description: "Investment portfolio and analysis reports",
      subGroups: [
        {
          id: 21,
          name: "Equity Investments",
          path: "C:/Documents/Investments/Equity",
          description: "Stock and equity investment reports",
        },
        {
          id: 22,
          name: "Fixed Income",
          path: "C:/Documents/Investments/FixedIncome",
          description: "Bonds and fixed income reports",
        },
      ],
    },
    // you can add more here to test pagination
  ];

  // Pagination logic
  const groupsPerPage = 5;
  const indexOfLast = currentPage * groupsPerPage;
  const indexOfFirst = indexOfLast - groupsPerPage;
  const currentGroups = groups.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(groups.length / groupsPerPage);

  const toggleGroup = (id) => {
    setExpandedGroups((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleAddSubGroup = () => {
    setSubGroups([
      ...subGroups,
      { name: "", path: "", description: "" },
    ]);
  };

  const handleRemoveSubGroup = (index) => {
    const updated = [...subGroups];
    updated.splice(index, 1);
    setSubGroups(updated);
  };

  const resetModal = () => {
    setSubGroups([]);
    setShowModal(false);
  };

  return (
    <div className="container mt-4">
      <style>{`
        .thead-deep-blue th {
          background-color: ${DARK_BLUE};
          color: #fff;
        }
      `}</style>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="fw-bold">Groups Management</h4>
        <button
          className="btn btn-primary"
          onClick={() => setShowModal(true)}
        >
          <FaPlus className="me-2" /> Create Group
        </button>
      </div>
      <p className="text-muted">
        Manage your groups and subgroups with their folder paths and
        descriptions.
      </p>

      <table className="table table-hover">
        <thead className="thead-deep-blue">
          <tr>
            <th>Groups</th>
            <th>Folder Path</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {currentGroups.map((group) => (
            <React.Fragment key={group.id}>
              <tr className="fw-bold">
                <td
                  style={{
                    cursor: group.subGroups.length > 0 ? "pointer" : "default",
                  }}
                  onClick={() =>
                    group.subGroups.length > 0 && toggleGroup(group.id)
                  }
                >
                  {group.subGroups.length > 0 &&
                    (expandedGroups[group.id] ? (
                      <FaChevronDown className="me-2" />
                    ) : (
                      <FaChevronRight className="me-2" />
                    ))}
                  {group.name}
                </td>
                <td>{group.path}</td>
                <td>{group.description}</td>
                <td>
                  <button className="btn btn-sm btn-success me-2">
                    Edit
                  </button>
                  <button className="btn btn-sm btn-danger">Delete</button>
                </td>
              </tr>

              {/* SubGroups */}
              {expandedGroups[group.id] &&
                group.subGroups.map((sub, index) => (
                  <tr key={index}>
                    <td className="ps-5">{sub.name}</td>
                    <td>{sub.path}</td>
                    <td>{sub.description}</td>
                    <td>{/* No actions for subgroups */}</td>
                  </tr>
                ))}
            </React.Fragment>
          ))}
        </tbody>
      </table>

      {/* ✅ Pagination under table */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />

      {/* Modal */}
      {showModal && (
        <div className="modal d-block" tabIndex="-1">
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Create New Group</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={resetModal}
                ></button>
              </div>
              <div className="modal-body">
                {/* Group Info */}
                <div className="mb-3">
                  <label className="form-label">Group Name *</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g., Wealth Group"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Folder Path *</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g., C:/Documents/Wealth"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Description *</label>
                  <textarea
                    className="form-control"
                    rows="2"
                    placeholder="e.g., Consists of wealth group reports"
                  ></textarea>
                </div>

                {/* SubGroup Section */}
                <div className="mb-3">
                  <button
                    className="btn btn-outline-primary"
                    type="button"
                    onClick={handleAddSubGroup}
                  >
                    + Add SubGroup
                  </button>
                </div>

                {subGroups.map((sub, index) => (
                  <div key={index} className="mb-4 border p-3 rounded">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <h6 className="fw-bold mb-0">SubGroup {index + 1}</h6>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleRemoveSubGroup(index)}
                      >
                        <FaTrash className="me-1" /> Remove
                      </button>
                    </div>
                    <div className="mb-2">
                      <label className="form-label">Name *</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="e.g., Wealth India"
                      />
                    </div>
                    <div className="mb-2">
                      <label className="form-label">Folder Path *</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="e.g., C:/Documents/Wealth/India"
                      />
                    </div>
                    <div className="mb-2">
                      <label className="form-label">Description *</label>
                      <textarea
                        className="form-control"
                        rows="2"
                        placeholder="e.g., Indian wealth management reports"
                      ></textarea>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={resetModal}>
                  Cancel
                </button>
                <button
                  className="btn btn-primary"
                  onClick={resetModal} // just closes modal for now
                >
                  Create Group
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewGroups;
