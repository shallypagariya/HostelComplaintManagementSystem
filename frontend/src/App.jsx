import React from "react";
import { Routes, Route } from "react-router-dom";
import HomePage from "./components/HomePage";
import StudentDashboard from "./components/StudentDashboard";
import AdminDashboard from "./components/AdminDashboard";
import AllComplaints from "./components/AllComplaints";
import ManageUsers from "./components/ManageUsers";
import ViewReports from "./components/ViewReports";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/student-dashboard" element={<StudentDashboard />} />
      <Route path="/admin-dashboard" element={<AdminDashboard />} />
      <Route path="/all-complaints" element={<AllComplaints />} /> {/* ✅ New route */}
      <Route path="/manage-users" element={<ManageUsers />}/>
      <Route path="/view-reports" element={<ViewReports />} />
    </Routes>
  );
}
