import React from "react";
import "../styles/Group.css";

const Group = () => {
  return (
    <div className="groups-page">

      {/* Create Group */}
      <div className="create-group">
        <h4>Create Group</h4>
        <label>Group Name</label>
        <input type="text" placeholder="Enter group name" />

        <label>Folder Path</label>
        <input type="text" placeholder="Enter folder path" />

        <label>Report Names</label>
        <input type="text" placeholder="Enter report names" />

        <button>Create</button>
      </div>

      {/* Existing Groups */}
      <div className="existing-groups">
        <h4>Existing Groups</h4>
        <table>
          <thead>
            <tr>
              <th>Group Name</th>
              <th>Folder</th>
              <th>Reports</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Wealth Compliance</td>
              <td>Wealth</td>
              <td>Compliance Report</td>
              <td>
                <button className="edit-btn" style={{ marginRight: "8px" }}>
                  Edit
                </button>
                <button className="delete-btn">Delete</button>
              </td>
            </tr>
            <tr>
              <td>Wealth User Admin</td>
              <td>Wealth</td>
              <td>User Report</td>
              <td>
                <button className="edit-btn" style={{ marginRight: "8px" }}>
                  Edit
                </button>
                <button className="delete-btn">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Group;
