import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addTodo, toggleTodo, removeTodo, updateTodoName } from './store';
import { Button, Form, ListGroup } from 'react-bootstrap';

export default function TodoList() {
  const [input, setInput] = useState('');
  const [editId, setEditId] = useState(null);
  const [editValue, setEditValue] = useState('');

  const todos = useSelector(state => state.todos);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (input.trim() !== '') {
      dispatch(addTodo(input));
      setInput('');
    }
  };

  const handleUpdate = (id) => {
    if (editValue.trim() !== '') {
      dispatch(updateTodoName({ id, name: editValue }));
      setEditId(null);
      setEditValue('');
    }
  };

  return (
    <div>
      {/* Input Field */}
      <Form className="d-flex mb-3">
        <Form.Control
          type="text"
          placeholder="Enter todo"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <Button variant="primary" onClick={handleAdd} className="ms-2">Add</Button>
      </Form>

      {/* Todo List */}
      <ListGroup>
        {todos.map(todo => (
          <ListGroup.Item
            key={todo.id}
            className="d-flex justify-content-between align-items-center"
          >
            {editId === todo.id ? (
              <>
                <Form.Control
                  type="text"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  className="me-2"
                />
                <Button variant="success" size="sm" onClick={() => handleUpdate(todo.id)}>Save</Button>
              </>
            ) : (
              <div className="d-flex align-items-center flex-grow-1">
                {/* Checkbox to toggle completed */}
                <Form.Check
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => dispatch(toggleTodo(todo.id))}
                  className="me-2"
                />

                {/* Todo Name (no underline when completed) */}
                <span>
                  {todo.name}
                </span>

                {/* Status Badge with spacing */}
                <span className={`badge ms-3 ${todo.completed ? 'bg-success' : 'bg-secondary'}`}>
                  {todo.completed ? 'Completed' : 'Pending'}
                </span>

                {/* Action Buttons */}
                <div className="ms-auto">
                  <Button
                    variant="warning"
                    size="sm"
                    onClick={() => { setEditId(todo.id); setEditValue(todo.name); }}
                    className="me-2"
                  >
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => dispatch(removeTodo(todo.id))}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            )}
          </ListGroup.Item>
        ))}
      </ListGroup>
    </div>
  );
}
