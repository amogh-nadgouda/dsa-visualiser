import { useState } from "react";
import "./App.css";

function App() {
  const [nodes, setNodes] = useState([
    { id: 1, value: 10 },
    { id: 2, value: 20 },
    { id: 3, value: 40 },
  ]);

  function addNode() {
    setNodes([
      ...nodes,
      { id: nodes.length + 1, value: Math.floor(Math.random() * 99) + 1 },
    ]);
  }

  function deleteHead() {
    setNodes(nodes.slice(1));
  }

  return (
    <div className="app">
      <div className="header">
        <h1>
          Linked List Visualizer
          <span className="count-badge">{nodes.length} nodes</span>
        </h1>
        <p>Visualise singly linked list operations in real time</p>
      </div>

      <div className="card">
        <div className="list-container">
          {nodes.map((node, index) => (
            <span
              key={node.id}
              style={{ display: "flex", alignItems: "center" }}
            >
              <div className="node">{node.value}</div>
              {index < nodes.length - 1 ? (
                <span className="arrow">→</span>
              ) : (
                <span className="null-label">→ null</span>
              )}
            </span>
          ))}
          {nodes.length === 0 && (
            <span className="null-label">null — empty list</span>
          )}
        </div>
      </div>

      <div className="controls">
        <button className="btn btn-primary" onClick={addNode}>
          + Add Node
        </button>
        <button className="btn btn-danger" onClick={deleteHead}>
          Delete Head
        </button>
      </div>
    </div>
  );
}

export default App;
