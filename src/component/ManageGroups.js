// src/GroupsManagement.js
import React, { useState } from "react";
import { FaPlus, FaChevronRight, FaChevronDown, FaTrash } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";

const GroupsManagement = () => {
  const [showModal, setShowModal] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState({});
  const [isEditMode, setIsEditMode] = useState(false);
  const [editGroupId, setEditGroupId] = useState(null);

  const [groups, setGroups] = useState([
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
    {
      id: 3,
      name: "Risk Management",
      path: "C:/Documents/Risk",
      description: "Risk assessment and management reports",
      subGroups: [],
    },
  ]);

  const [newGroup, setNewGroup] = useState({
    name: "",
    path: "",
    description: "",
    subGroups: [],
  });

  const resetForm = () => {
    setNewGroup({ name: "", path: "", description: "", subGroups: [] });
    setIsEditMode(false);
    setEditGroupId(null);
  };

  const handleSubGroupChange = (index, field, value) => {
    const updated = [...newGroup.subGroups];
    updated[index][field] = value;
    setNewGroup({ ...newGroup, subGroups: updated });
  };

  const handleAddSubGroup = () => {
    setNewGroup({
      ...newGroup,
      subGroups: [
        ...newGroup.subGroups,
        { name: "", path: "", description: "" },
      ],
    });
  };

  const handleRemoveSubGroup = (index) => {
    const updated = [...newGroup.subGroups];
    updated.splice(index, 1);
    setNewGroup({ ...newGroup, subGroups: updated });
  };

  const handleSaveGroup = () => {
    if (!newGroup.name || !newGroup.path || !newGroup.description) {
      alert("Please fill all required fields");
      return;
    }

    if (isEditMode) {
      // Update existing group
      const updatedGroups = groups.map((g) =>
        g.id === editGroupId ? { ...g, ...newGroup, id: editGroupId } : g
      );
      setGroups(updatedGroups);
    } else {
      // Create new group
      const newId = groups.length + 1;
      const groupToAdd = { ...newGroup, id: newId };
      setGroups([...groups, groupToAdd]);
    }

    resetForm();
    setShowModal(false);
  };

  const handleEditGroup = (group) => {
    setIsEditMode(true);
    setEditGroupId(group.id);
    setNewGroup({ ...group }); // load existing data into modal
    setShowModal(true);
  };

  const toggleGroup = (id) => {
    setExpandedGroups((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="fw-bold">Groups Management</h4>
        <button
          className="btn btn-primary"
          onClick={() => {
            resetForm();
            setShowModal(true);
          }}
        >
          <FaPlus className="me-2" /> Create Group
        </button>
      </div>
      <p className="text-muted">
        Manage your groups and subgroups with their folder paths and
        descriptions.
      </p>

      <table className="table table-hover">
        <thead className="table-dark">
          <tr>
            <th>Groups</th>
            <th>Folder Path</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {groups.map((group) => (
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
                  <button
                    className="btn btn-sm btn-success me-2"
                    onClick={() => handleEditGroup(group)}
                  >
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
                    <td>{/* no edit/delete here anymore */}</td>
                  </tr>
                ))}
            </React.Fragment>
          ))}
        </tbody>
      </table>

      {/* Modal */}
      {showModal && (
        <div className="modal d-block" tabIndex="-1">
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {isEditMode ? "Edit Group" : "Create New Group"}
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => {
                    resetForm();
                    setShowModal(false);
                  }}
                ></button>
              </div>
              <div className="modal-body">
                {/* Group Info */}
                <div className="mb-3">
                  <label className="form-label">Group Name *</label>
                  <input
                    type="text"
                    className="form-control"
                    value={newGroup.name}
                    onChange={(e) =>
                      setNewGroup({ ...newGroup, name: e.target.value })
                    }
                    placeholder="e.g., Wealth Group"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Folder Path *</label>
                  <input
                    type="text"
                    className="form-control"
                    value={newGroup.path}
                    onChange={(e) =>
                      setNewGroup({ ...newGroup, path: e.target.value })
                    }
                    placeholder="e.g., C:/Documents/Wealth"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Description *</label>
                  <textarea
                    className="form-control"
                    rows="2"
                    value={newGroup.description}
                    onChange={(e) =>
                      setNewGroup({ ...newGroup, description: e.target.value })
                    }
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

                {newGroup.subGroups.map((sub, index) => (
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
                        value={sub.name}
                        onChange={(e) =>
                          handleSubGroupChange(index, "name", e.target.value)
                        }
                      />
                    </div>
                    <div className="mb-2">
                      <label className="form-label">Folder Path *</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="e.g., C:/Documents/Wealth/India"
                        value={sub.path}
                        onChange={(e) =>
                          handleSubGroupChange(index, "path", e.target.value)
                        }
                      />
                    </div>
                    <div className="mb-2">
                      <label className="form-label">Description *</label>
                      <textarea
                        className="form-control"
                        rows="2"
                        placeholder="e.g., Indian wealth management reports"
                        value={sub.description}
                        onChange={(e) =>
                          handleSubGroupChange(
                            index,
                            "description",
                            e.target.value
                          )
                        }
                      ></textarea>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => {
                    resetForm();
                    setShowModal(false);
                  }}
                >
                  Cancel
                </button>
                <button className="btn btn-primary" onClick={handleSaveGroup}>
                  {isEditMode ? "Save Changes" : "Create Group"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GroupsManagement;
