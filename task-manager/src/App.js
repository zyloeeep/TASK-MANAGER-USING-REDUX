import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTask, deleteTask } from './redux/taskSlice';
import './App.css';

function App() {
  const [input, setInput] = useState('');
  const dispatch = useDispatch();
  const tasks = useSelector((state) => state.tasks.list);

  const handleAddTask = () => {
    if (input.trim()) {
      dispatch(addTask(input));
      setInput('');
    }
  };

  return (
    <div className="App">
      <div className="glass-container">
        <h1 className="title">Task Manager</h1>
        <input 
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
          placeholder="Enter a task..."
        />
        <button onClick={handleAddTask}>Add</button>

        <div className="task-board">
          {tasks.length === 0 ? (
            <p>No tasks yet</p>
          ) : (
            tasks.map((task) => (
              <div key={task.id} className="task-item">
                <span>{task.text}</span>
                <button 
                  className="delete-btn" 
                  onClick={() => dispatch(deleteTask(task.id))}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;