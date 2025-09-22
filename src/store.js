import { configureStore, createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Fetch todos (limit to 10)
export const fetchTodos = createAsyncThunk('todos/fetchTodos', async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/todos');
  return await res.json();
});

// Optional: simulate API POST
export const addTodoAsync = createAsyncThunk('todos/addTodoAsync', async (name) => {
  const res = await fetch('https://jsonplaceholder.typicode.com/todos', {
    method: 'POST',
    body: JSON.stringify({ title: name, completed: false, userId: 1 }),
    headers: { 'Content-Type': 'application/json' }
  });
  const data = await res.json();
  return { ...data, id: Date.now() }; // ensure unique id
});

const todoSlice = createSlice({
  name: 'todos',
  initialState: [],
  reducers: {
    addTodo: (state, action) => {
      state.push({ id: Date.now(), title: action.payload, completed: false });
    },
    toggleTodo: (state, action) => {
      const todo = state.find(t => t.id === action.payload);
      if (todo) todo.completed = !todo.completed;
    },
    removeTodo: (state, action) => state.filter(t => t.id !== action.payload),
    updateTodoName: (state, action) => {
      const { id, name } = action.payload;
      const todo = state.find(t => t.id === id);
      if (todo) todo.title = name;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.fulfilled, (state, action) => action.payload)
      .addCase(addTodoAsync.fulfilled, (state, action) => state.push(action.payload));
  }
});

export const { addTodo, toggleTodo, removeTodo, updateTodoName } = todoSlice.actions;

export const store = configureStore({ reducer: { todos: todoSlice.reducer } });
