import React, { useState } from "react";
import FolderIcon from "@mui/icons-material/Folder";
import FolderOpenIcon from "@mui/icons-material/FolderOpen";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import ArrowRightIcon from "@mui/icons-material/ArrowRight";

const TreeNode = ({ node, onSelect, selectedId }) => {
  const [expanded, setExpanded] = useState(false);
  const isActive = selectedId === node.id;

  const handleClick = () => {
    if (node.type === "folder") setExpanded(!expanded);
    onSelect(node);
  };

  return (
    <div style={{ marginLeft: "12px" }}>

      {/* Row */}
      <div
        onClick={handleClick}
        style={{
          display: "flex",
          alignItems: "center",
          padding: "6px 8px",
          borderRadius: "6px",
          cursor: "pointer",
          background: isActive ? "#2d3848" : "transparent",
          color: isActive ? "#90caf9" : "#cdd3dd",
          transition: "0.15s ease",
        }}
      >
      
        {node.type === "folder" && (
          <span style={{ marginRight: "4px" }}>
            {expanded ? (
              <ArrowDropDownIcon sx={{ fontSize: 20, color: "#90caf9" }} />
            ) : (
              <ArrowRightIcon sx={{ fontSize: 20, color: "#90caf9" }} />
            )}
          </span>
        )}

        {/* Icon */}
        <span style={{ marginRight: "8px" }}>
          {node.type === "folder"
            ? expanded
              ? <FolderOpenIcon sx={{ color: "#64b5f6" }} />
              : <FolderIcon sx={{ color: "#90a4ae" }} />
            : <InsertDriveFileIcon sx={{ color: "#cfd8dc" }} />}
        </span>

        {/* Name */}
        <span style={{ fontSize: "14px", fontWeight: isActive ? 600 : 400 }}>
          {node.name}
        </span>
      </div>

      {/* Children */}
      {expanded && node.children && (
        <div style={{ marginLeft: "18px", borderLeft: "1px solid #3b4757", paddingLeft: "4px" }}>
          {node.children.map(child => (
            <TreeNode 
              key={child.id} 
              node={child} 
              onSelect={onSelect} 
              selectedId={selectedId} 
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default TreeNode;
