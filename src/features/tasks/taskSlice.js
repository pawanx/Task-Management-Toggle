import { createSlice } from "@reduxjs/toolkit";

export const taskSlice = createSlice({
  name: "tasks",
  initialState: {
    tasks: [
      {
        taskId: "T001",
        taskName: "Get groceries from market.",
        status: "Pending",
        date: "15/5/2016",
      },
      {
        taskId: "T002",
        taskName: "Go to gym.",
        status: "Completed",
        date: "15/5/2016",
      },
      {
        taskId: "T003",
        taskName: "Water the plants.",
        status: "Completed",
        date: "16/5/2016",
      },
      {
        taskId: "T004",
        taskName: "Go to the park.",
        status: "Completed",
        date: "16/5/2016",
      },
      {
        taskId: "T005",
        taskName: "Get my room cleaned.",
        status: "Pending",
        date: "16/5/2016",
      },
    ],
  },
  reducers: [],
});

export default taskSlice.reducer;
