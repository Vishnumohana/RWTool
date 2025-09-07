import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./component/Layout";
import Dashboard from "./component/Dashboard";
import UserApproval from "./component/UserApproval";
import Group from "./component/Group";
import AdminProfile from "./component/AdminProfile";
import ManageGroups from "./component/ManageGroups";
import NewGroups from "./component/NewGroups";
import ApprovedRequests from "./component/ApprovedRequests";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="user-approval" element={<UserApproval />} />
          {/* <Route path="groups" element={<Group></Group>}></Route> */}
          <Route path="groups" element={<NewGroups></NewGroups>}></Route>
          <Route path="profile" element={<AdminProfile></AdminProfile>}></Route>
          <Route path="approved" element={<ApprovedRequests></ApprovedRequests>}></Route>
        </Route>
      </Routes>
    </Router>
    // <>
    // <AdminProfile></AdminProfile>
    // </>
    // <>
    // <ManageGroups></ManageGroups>
    // <NewGroups></NewGroups>
    // </>
  );
}

export default App;
