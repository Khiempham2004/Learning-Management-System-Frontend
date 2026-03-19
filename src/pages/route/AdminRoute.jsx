import React from "react";
import { Navigate } from "react-router-dom";
const AdminRoute = ({ Children }) => {
  const user = JSON.stringify(localStorage.getItem("user"));

  if (!user || user.role !== "admin") {
    return <Navigate to="/admin" />;
  }
  return Children;
};

export default AdminRoute;
