import React from "react";
import TreeNode from "./TreeNode";

const TreeView = ({ data, onSelect }) => {
  return (
    <div style={{ padding: "10px" }}>
      {data.map((item) => (
        <TreeNode 
          key={item.id} 
          node={item} 
          onSelect={onSelect}
        />
      ))}
    </div>
  );
};

export default TreeView;
