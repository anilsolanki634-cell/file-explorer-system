import { createSlice } from "@reduxjs/toolkit";
import fileSystemData from "../data/fileSystemData";

const fileSlice = createSlice({

  name: "files",
  initialState: {
    data: fileSystemData,
    selected: null
  },
  reducers: {
    setFileSystem: (state, action) => {

      state.data = action.payload;
    },
    setSelected: (state, action) => {
      state.selected = action.payload;
      
    }
  }
});

export const { setFileSystem, setSelected } = fileSlice.actions;
export default fileSlice.reducer;
