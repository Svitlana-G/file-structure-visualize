import "./App.css";
import { useState, useEffect } from "react";
import FileNode from "./components/FileNode/FileNode";

function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch((err) => console.error("Data fetch error:", err));
  }, []);

  if (!data) return <div>Loading data...</div>;

  return (
    <div>
      <h1>File Explorer</h1>
      {Object.entries(data.root).map(([name, node]) => (
        <FileNode key={name} name={name} node={node} />
      ))}
    </div>
  );
}

export default App;
