import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./component/Layout";
import Dashboard from "./component/Dashboard";
import UserApproval from "./component/UserApproval";
import Group from "./component/Group";
import AdminProfile from "./component/AdminProfile";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="user-approval" element={<UserApproval />} />
          <Route path="groups" element={<Group></Group>}></Route>
        </Route>
      </Routes>
    </Router>
    // <>
    // <AdminProfile></AdminProfile>
    // </>
  );
}

export default App;
