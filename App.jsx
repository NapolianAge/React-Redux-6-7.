import AddTodo from './features/todos/AddTodo';
import TodoList from './features/todos/TodoList';

export default function App() {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>Todo App</h1>
      <AddTodo />
      <TodoList />
    </div>
  );
}