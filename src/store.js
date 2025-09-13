import { configureStore, createSlice } from '@reduxjs/toolkit';

const todoSlice = createSlice({
  name: 'todos',
  initialState: [],
  reducers: {
    addTodo: (state, action) => {
      state.push({ id: Date.now(), name: action.payload, completed: false });
    },
    toggleTodo: (state, action) => {
      const todo = state.find(t => t.id === action.payload);
      if (todo) todo.completed = !todo.completed;
    },
    removeTodo: (state, action) => {
      return state.filter(t => t.id !== action.payload);
    },
    updateTodoName: (state, action) => {
      const { id, name } = action.payload;
      const todo = state.find(t => t.id === id);
      if (todo) todo.name = name;
    }
  }
});

export const { addTodo, toggleTodo, removeTodo, updateTodoName } = todoSlice.actions;

export const store = configureStore({
  reducer: {
    todos: todoSlice.reducer
  }
});
