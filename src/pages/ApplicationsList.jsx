// src/pages/ApplicationsList.jsx
import React from "react";
import { Link } from "react-router-dom";

const mockApplications = [
  { id: 1, name: "Loan Approval System", status: "Active", createdAt: "2025-09-10" },
  { id: 2, name: "Insurance Claims", status: "Inactive", createdAt: "2025-09-08" },
  { id: 3, name: "E-commerce Orders", status: "Active", createdAt: "2025-09-01" },
];

const ApplicationsList = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Applications</h1>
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
          {mockApplications.map((app) => (
            <tr key={app.id} className="text-center">
              <td className="px-4 py-2 border">{app.name}</td>
              <td className="px-4 py-2 border">{app.status}</td>
              <td className="px-4 py-2 border">{app.createdAt}</td>
              <td className="px-4 py-2 border">
                <Link
                  to={`/applications/${app.id}`}
                  className="text-blue-500 hover:underline"
                >
                  View Details
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ApplicationsList;
