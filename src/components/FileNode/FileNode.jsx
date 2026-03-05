import { useState } from "react";
import "./FileNode.css";

const FileNode = ({ name, node }) => {
  const isFolder = node.type === "folder";
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="file-node">
      <div
        onClick={() => isFolder && setIsOpen(!isOpen)}
        style={{ cursor: isFolder ? "pointer" : "default" }}
      >
        <span>{isFolder ? (isOpen ? "📂" : "📁") : "📄"}</span>
        <span className="node-name">{name}</span>
      </div>
      {isFolder && isOpen && node.children && (
        <div className="children-container">
          {Object.entries(node.children).map(([childName, childNode]) => (
            <FileNode key={childName} name={childName} node={childNode} />
          ))}
        </div>
      )}
    </div>
  );
};

export default FileNode;
