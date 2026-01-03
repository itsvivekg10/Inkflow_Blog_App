import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// 1. Updated Thunk to handle POST
export const addPost = createAsyncThunk(
  "post/addPost",
  async (postData, thunkAPI) => {
    try {
      const response = await fetch("http://localhost:3000/api/profile/addPost", {
        method: "POST", // Change method to POST
        headers: {
          "Content-Type": "application/json", // Tell the server we are sending JSON
        },
        body: JSON.stringify(postData), // Pass the data here
      });

      const data = await response.json();

      if (!response.ok) {
        return thunkAPI.rejectWithValue(data.message || "Failed to add post");
      }

      return data; 
    } catch (err) {
      return thunkAPI.rejectWithValue(err.message);
    }
  }
);

const postSlice = createSlice({
  name: "post",
  initialState: {
    postData: null,
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(addPost.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addPost.fulfilled, (state, action) => {
        state.loading = false;
        state.postData = action.payload; // Usually the saved post object from DB
      })
      .addCase(addPost.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export default postSlice.reducer;