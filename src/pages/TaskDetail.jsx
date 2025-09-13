// src/pages/TaskDetail.jsx
import React from "react";
import { useParams } from "react-router-dom";
import CommentsSection from "../components/CommentsSection";
import FileSection from "../components/FileSection";

const mockTasks = {
  101: [
    { id: 1, name: "Verify Documents", type: "Manual", assignedUser: "Alice", status: "Pending", createdAt: "2025-09-05" },
    { id: 2, name: "Credit Score Check", type: "Automated", assignedUser: "System", status: "Completed", createdAt: "2025-09-06" },
  ],
  102: [
    { id: 3, name: "Background Check", type: "Manual", assignedUser: "Bob", status: "In Progress", createdAt: "2025-09-07" },
  ],
  201: [
    { id: 4, name: "Claims Validation", type: "Automated", assignedUser: "System", status: "Active", createdAt: "2025-09-03" },
  ],
};

const TaskDetail = () => {
  const { workflowId, taskId } = useParams();
  const tasks = mockTasks[workflowId] || [];
  const task = tasks.find((t) => String(t.id) === taskId);

  if (!task) {
    return <p className="p-6">Task not found.</p>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Task Detail</h1>
      <div className="space-y-2">
        <p><strong>Name:</strong> {task.name}</p>
        <p><strong>Type:</strong> {task.type}</p>
        <p><strong>Assigned User:</strong> {task.assignedUser}</p>
        <p><strong>Status:</strong> {task.status}</p>
        <p><strong>Created At:</strong> {task.createdAt}</p>
      </div>
      <CommentsSection entityId={taskId} />
<FileSection entityId={taskId} />

    </div>
  );
};

export default TaskDetail;
