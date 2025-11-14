import React, { useState } from "react";
import TreeView from "./components/TreeView";
import './App.css';
import { useDispatch, useSelector } from "react-redux";
import { setSelected, setFileSystem } from "./store/fileSlice";
import { updateNode, deleteNode } from "./utils/treeUtils";
import { Button, Stack, Snackbar, Alert } from "@mui/material";
import CreateNewFolderIcon from "@mui/icons-material/CreateNewFolder";
import NoteAddIcon from "@mui/icons-material/NoteAdd";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { TextField, InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

function App() {
  let nextId = 100;

  const dispatch = useDispatch();
  const fileSystem = useSelector(state => state.files.data);
  const selectedNode = useSelector(state => state.files.selected);
  const [searchQuery, setSearchQuery] = useState("");
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });
  const showMessage = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar(prev => ({ ...prev, open: false }));
  };

  // Helper to check duplicate names
  const isDuplicateName = (parent, name) => {
    if (!parent.children) return false;
    return parent.children.some(child => child.name.toLowerCase() === name.toLowerCase());
  };

  // CREATE FILE
  const createFile = (parent) => {
    if (parent.type !== "folder") {
      showMessage("Files can only be created inside folders", "error");
      return;
    }

    const fileName = prompt("Enter file name:");
    if (!fileName) return;

    if (isDuplicateName(parent, fileName)) {
      showMessage(`A file or folder named "${fileName}" already exists.`, "error");
      return;
    }

    const newFile = { id: nextId++, name: fileName, type: "file", content: "// new file" };
    const updatedTree = updateNode(fileSystem, parent.id, node => ({
      ...node,
      children: [...(node.children || []), newFile]
    }));

    dispatch(setFileSystem(updatedTree));
    showMessage(`File "${fileName}" created successfully!`, "success");
  };

  // CREATE FOLDER
  const createFolder = (parent) => {
    if (parent.type !== "folder") {
      showMessage("Folders can only be created inside folders", "error");
      return;
    }

    const folderName = prompt("Enter folder name:");
    if (!folderName) return;

    if (isDuplicateName(parent, folderName)) {
      showMessage(`A file or folder named "${folderName}" already exists.`, "error");
      return;
    }

    const newFolder = { id: nextId++, name: folderName, type: "folder", children: [] };
    const updatedTree = updateNode(fileSystem, parent.id, node => ({
      ...node,
      children: [...(node.children || []), newFolder]
    }));

    dispatch(setFileSystem(updatedTree));
    showMessage(`Folder "${folderName}" created successfully!`, "success");
  };

  // RENAME
  const renameItem = (item) => {
    const newName = prompt("Enter new name:", item.name);
    if (!newName) return;

    if (selectedNode && selectedNode.children && isDuplicateName(selectedNode, newName)) {
      showMessage(`A file or folder named "${newName}" already exists.`, "error");
      return;
    }

    const updatedTree = updateNode(fileSystem, item.id, node => ({ ...node, name: newName }));
    dispatch(setFileSystem(updatedTree));
    showMessage(`"${item.name}" renamed to "${newName}" successfully!`, "success");
  };

  // DELETE
  const deleteItem = (item) => {
    if (!window.confirm(`Delete "${item.name}"?`)) return;

    const updatedTree = deleteNode(fileSystem, item.id);
    dispatch(setFileSystem(updatedTree));
    showMessage(`"${item.name}" deleted successfully!`, "success");
  };

const filterTree = (nodes, query) => {
  if (!query) return nodes;

  return nodes
    .map(node => {
      if (node.type === "folder") {
        const filteredChildren = filterTree(node.children || [], query);
        if (node.name.toLowerCase().includes(query.toLowerCase()) || filteredChildren.length > 0) {
          return { ...node, children: filteredChildren, expanded: true }; // auto-expand
        }
      } else if (node.name.toLowerCase().includes(query.toLowerCase())) {
        return node;
      }
      return null;
    })
    .filter(Boolean);
};


return (
    <div className="app-wrapper">

      {/* LEFT PANEL */}
      <div className="left-panel">


    <TextField
      fullWidth
      placeholder="Search files/folders..."
      variant="outlined"
      size="small"
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon />
          </InputAdornment>
        ),
      }}
      sx={{
        mb: 2,
        "& .MuiOutlinedInput-root": {
          borderRadius: "8px",
          backgroundColor: "#f5f5f5",
        },
        "& .MuiOutlinedInput-notchedOutline": {
          borderColor: "#ccc",
        },
        "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
          borderColor: "#1976d2",
        },
      }}
    />

       <TreeView
    data={filterTree(fileSystem, searchQuery)}
    onSelect={(node) => dispatch(setSelected(node))}
    selectedId={selectedNode?.id}
  />
      </div>

      {/* RIGHT PANEL */}
      <div className="right-panel">

        {/* Buttons */}
        {selectedNode && (
          <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
            <Button
              variant="contained"
              color="primary"
              startIcon={<NoteAddIcon />}
              onClick={() => createFile(selectedNode)}
            >
              New File
            </Button>

            <Button
              variant="contained"
              color="secondary"
              startIcon={<CreateNewFolderIcon />}
              onClick={() => createFolder(selectedNode)}
            >
              New Folder
            </Button>

            <Button
              variant="outlined"
              color="info"
              startIcon={<EditIcon />}
              onClick={() => renameItem(selectedNode)}
            >
              Rename
            </Button>

            <Button
              variant="outlined"
              color="error"
              startIcon={<DeleteIcon />}
              onClick={() => deleteItem(selectedNode)}
            >
              Delete
            </Button>
          </Stack>
        )}

        {/* File / Folder Content */}
        {selectedNode ? (
          selectedNode.type === "file" ? (
            <pre>{selectedNode.content}</pre>
          ) : (
            <h2>{selectedNode.name}</h2>
          )
        ) : (
          <h2>Select a file</h2>
        )}

      </div>

      {/* Snackbar for messages */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: "100%" }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </div>
  );
}

export default App;
