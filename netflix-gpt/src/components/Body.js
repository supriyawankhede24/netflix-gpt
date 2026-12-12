import React, { Component } from "react";
import { Routes, Route, Navigate } from "react-router";
import Login from "./Login";
import Browse from "./Browse";

const Body = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/browse" element={<Browse />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
};

export default Body;
