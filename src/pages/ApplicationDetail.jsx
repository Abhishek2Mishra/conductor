// src/pages/ApplicationDetail.jsx
import React from "react";
import { useParams, Link } from "react-router-dom";
import CommentsSection from "../components/CommentsSection";
import FileSection from "../components/FileSection";

const mockWorkflows = {
  1: [
    { id: 101, name: "Loan Approval Flow", status: "Active", createdAt: "2025-09-05" },
    { id: 102, name: "Credit Check Flow", status: "Inactive", createdAt: "2025-09-02" },
  ],
  2: [
    { id: 201, name: "Claims Validation Flow", status: "Active", createdAt: "2025-09-03" },
  ],
  3: [
    { id: 301, name: "Order Processing Flow", status: "Active", createdAt: "2025-09-07" },
  ],
};

const ApplicationDetail = () => {
  const { id } = useParams();
  const workflows = mockWorkflows[id] || [];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Application Detail (ID: {id})</h1>

      <h2 className="text-xl font-semibold mb-2">Workflows</h2>
      {workflows.length === 0 ? (
        <p>No workflows found for this application.</p>
      ) : (
        <table className="min-w-full border border-gray-300 rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 border">Name</th>
              <th className="px-4 py-2 border">Status</th>
              <th className="px-4 py-2 border">Created At</th>
              <th className="px-4 py-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {workflows.map((wf) => (
              <tr key={wf.id} className="text-center">
                <td className="px-4 py-2 border">{wf.name}</td>
                <td className="px-4 py-2 border">{wf.status}</td>
                <td className="px-4 py-2 border">{wf.createdAt}</td>
                <td className="px-4 py-2 border">
                  <Link
                    to={`/applications/${id}/workflows/${wf.id}`}
                    className="text-blue-500 hover:underline"
                  >
                    View Workflow
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <CommentsSection entityId={id} />
    <FileSection entityId={id} />
    </div>
  );
};

export default ApplicationDetail;
