import "./FileNode.css";

const FileNode = ({ name, node }) => {
  const isFolder = node.type === "folder";
  return (
    <div className="fileNode">
      <div>
        <span>{isFolder ? "📁" : "📄"}</span>
        <span style={{ marginLeft: "5px" }}>{name}</span>
      </div>
      {isFolder && node.children && (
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
