// src/App.jsx
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import ApplicationsList from "./pages/ApplicationsList";
import ApplicationDetail from "./pages/ApplicationDetail";
import WorkflowDetail from "./pages/WorkflowDetail";
import TaskDetail from "./pages/TaskDetail";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/applications" replace />} />
      <Route path="/applications" element={<ApplicationsList />} />
      <Route path="/applications/:id" element={<ApplicationDetail />} />
      <Route
        path="/applications/:appId/workflows/:workflowId"
        element={<WorkflowDetail />}
      />
      <Route
        path="/applications/:appId/workflows/:workflowId/tasks/:taskId"
        element={<TaskDetail />}
      />
    </Routes>
  );
}

export default App;  // ✅ must exist
