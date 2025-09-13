// src/components/FileSection.jsx
import React, { useState } from "react";

const FileSection = ({ entityId }) => {
  const [files, setFiles] = useState(["Audit.pdf"]);

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFiles([...files, file.name]);
    }
  };

  return (
    <div className="mt-6">
      <h2 className="text-lg font-semibold mb-2">Files</h2>
      <ul className="list-disc ml-5">
        {files.map((f, idx) => (
          <li key={idx}>
            <a href="#" className="text-blue-500 hover:underline">
              {f}
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-2">
        <input type="file" onChange={handleUpload} />
      </div>
    </div>
  );
};

export default FileSection;
