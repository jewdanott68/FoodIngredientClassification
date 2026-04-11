// src/components/ProtectedRoute.js
import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const userId = localStorage.getItem("user_id");

  // ถ้ายังไม่เข้าสู่ระบบ ให้เด้งไปหน้า Login
  if (!userId) {
    return <Navigate to="/login" replace />;
  }

  // ถ้าเข้าสู่ระบบแล้ว ให้เข้าหน้านั้นได้
  return children;
};

export default ProtectedRoute;
