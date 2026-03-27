import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo } from './todosSlice';

export default function AddTodo() {
  const [text, setText] = useState('');
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (!text) return;
    dispatch(addTodo(text));
    setText('');
  };

  return (
    <div>
      <input 
        type="text" 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        placeholder="New todo" 
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}