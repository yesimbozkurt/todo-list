import { createSlice } from "@reduxjs/toolkit";
// import { addTask, deleteTask, toggleCompleted } from "./actions";

export const todoSlice = createSlice({
    name: "tasks",
    initialState: {
        items: [],
    },
    reducers: {
        addTask: (state, action) => {
            state.items.push({
                id: Date.now(),
                text: action.payload,
                completed: false,
            });
        },
        deleteTask: (state, action) => {
            state.items = state.items.filter(item => item.id !== action.payload);
        },
        toggleCompleted: (state, action) => {
            const task = state.items.find((item) => item.id === action.payload);
            if (task) task.completed = !task.completed;
        },

    },
});

export const { addTask, deleteTask, toggleCompleted } = todoSlice.actions;
export default todoSlice.reducer;
