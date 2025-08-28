import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import tasks from "./tasks";

export const fetchTasks = createAsyncThunk('tasks/fetchTasks', async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(tasks);
    }, 1000); 
  });
});

const tasksSlice = createSlice({
    name:'tasks',
    initialState: {
        list:[],
        status: 'idle',
    },
    reducers: {},
    extraReducers: (builder)=> { 
        builder
            .addCase(fetchTasks.pending, (state)=>{
                state.status = 'loading';
            })
            .addCase(fetchTasks.fulfilled, (state, action)=>{
                state.status = 'succeeded';
                state.list = action.payload;
            })
            .addCase(fetchTasks.rejected, (state)=>{
                state.status = 'failed'
            })
    }
})

export default tasksSlice.reducer;  
