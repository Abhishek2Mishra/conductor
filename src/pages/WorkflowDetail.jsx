// src/pages/WorkflowDetail.jsx
import React from "react";
import { useParams, Link } from "react-router-dom";

const mockTasks = {
  101: [
    { id: 1001, name: "Collect Documents", status: "Completed", assignedTo: "Alice" },
    { id: 1002, name: "Credit Score Check", status: "In Progress", assignedTo: "Bob" },
  ],
  102: [
    { id: 1003, name: "Fetch Credit Report", status: "Pending", assignedTo: "Charlie" },
  ],
  201: [
    { id: 1004, name: "Validate Claim Documents", status: "Completed", assignedTo: "David" },
  ],
  301: [
    { id: 1005, name: "Verify Payment", status: "In Progress", assignedTo: "Eve" },
    { id: 1006, name: "Pack Items", status: "Pending", assignedTo: "Frank" },
  ],
};

const WorkflowDetail = () => {
  const { appId, workflowId } = useParams();
  const tasks = mockTasks[workflowId] || [];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Workflow Detail (App ID: {appId}, Workflow ID: {workflowId})
      </h1>

      <h2 className="text-xl font-semibold mb-2">Tasks</h2>
      {tasks.length === 0 ? (
        <p>No tasks found for this workflow.</p>
      ) : (
        <table className="min-w-full border border-gray-300 rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 border">Task Name</th>
              <th className="px-4 py-2 border">Status</th>
              <th className="px-4 py-2 border">Assigned To</th>
              <th className="px-4 py-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.id} className="text-center">
                <td className="px-4 py-2 border">{task.name}</td>
                <td className="px-4 py-2 border">{task.status}</td>
                <td className="px-4 py-2 border">{task.assignedTo}</td>
                <td className="px-4 py-2 border">
                  <Link
                    to={`/applications/${appId}/workflows/${workflowId}/tasks/${task.id}`}
                    className="text-blue-500 hover:underline"
                  >
                    View Task
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default WorkflowDetail;
