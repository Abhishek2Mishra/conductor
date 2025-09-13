// src/components/CommentsSection.jsx
import React, { useState } from "react";

const CommentsSection = ({ entityId }) => {
  const [comments, setComments] = useState([
    { author: "ravi", content: "Please upload your organization’s doc.", createdAt: "2025-09-10T15:00:00" },
    { author: "john_doe", content: "ok.", createdAt: "2025-09-10T15:30:00" },
  ]);

  const [newComment, setNewComment] = useState("");

  const handleAddComment = () => {
    if (!newComment.trim()) return;
    const newEntry = {
      author: "current_user",
      content: newComment,
      createdAt: new Date().toISOString(),
    };
    setComments([...comments, newEntry]);
    setNewComment("");
  };

  return (
    <div className="mt-6">
      <h2 className="text-lg font-semibold mb-2">Comments</h2>
      <ul className="space-y-2">
        {comments.map((c, idx) => (
          <li key={idx} className="border p-2 rounded">
            <p className="text-sm">
              <strong>{c.author}</strong> ({new Date(c.createdAt).toLocaleString()}):
            </p>
            <p>{c.content}</p>
          </li>
        ))}
      </ul>
      <div className="flex mt-3">
        <input
          type="text"
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Add a comment..."
          className="flex-1 border rounded px-2 py-1 mr-2"
        />
        <button
          onClick={handleAddComment}
          className="bg-blue-500 text-white px-3 py-1 rounded"
        >
          Add
        </button>
      </div>
    </div>
  );
};

export default CommentsSection;
