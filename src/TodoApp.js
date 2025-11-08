import { useState } from 'react';
import Button from './Button';
import './TodoApp.css';

const TodoApp = () => {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(false);

  const addTask = () => {
    if (inputValue.trim() !== '') {
      setLoading(true);
      // Simulate API call delay
      setTimeout(() => {
        const newTask = {
          id: Date.now(),
          text: inputValue.trim(),
          completed: false,
          createdAt: new Date().toLocaleString()
        };
        
        setTasks([...tasks, newTask]);
        setInputValue('');
        setLoading(false);
      }, 500);
    }
  };

  const toggleTaskCompletion = (taskId) => {
    setTasks(tasks.map(task => 
      task.id === taskId 
        ? { ...task, completed: !task.completed }
        : task
    ));
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const clearCompletedTasks = () => {
    setTasks(tasks.filter(task => !task.completed));
  };

  const filteredTasks = tasks.filter(task => {
    switch (filter) {
      case 'active': return !task.completed;
      case 'completed': return task.completed;
      default: return true;
    }
  });

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;

  return (
    <div className="todo-app">
      <header className="todo-header">
        <h1>Enhanced Todo App</h1>
        <p>Using reusable Button components</p>
      </header>

      {/* Add Task Section with Button Component */}
      <div className="add-task-section">
        <div className="input-group">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTask()}
            placeholder="What needs to be done?"
            className="task-input"
          />
          <Button
            onClick={addTask}
            variant="primary"
            size="large"
            disabled={!inputValue.trim() || loading}
            className={loading ? 'btn-loading' : ''}
          >
            {loading ? 'Adding...' : 'Add Task'}
          </Button>
        </div>
      </div>

      {/* Filter Controls with Button Components */}
      <div className="filter-controls">
        <Button
          variant={filter === 'all' ? 'primary' : 'outline'}
          size="small"
          onClick={() => setFilter('all')}
        >
          All ({totalTasks})
        </Button>
        <Button
          variant={filter === 'active' ? 'primary' : 'outline'}
          size="small"
          onClick={() => setFilter('active')}
        >
          Active ({totalTasks - completedTasks})
        </Button>
        <Button
          variant={filter === 'completed' ? 'primary' : 'outline'}
          size="small"
          onClick={() => setFilter('completed')}
        >
          Completed ({completedTasks})
        </Button>
      </div>

      {/* Tasks List */}
      <div className="tasks-list">
        {filteredTasks.length === 0 ? (
          <div className="empty-state">
            <p>
              {tasks.length === 0 
                ? "No tasks yet. Add a task to get started!" 
                : "No tasks match the current filter."}
            </p>
          </div>
        ) : (
          filteredTasks.map(task => (
            <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
              <div className="task-content">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTaskCompletion(task.id)}
                  className="task-checkbox"
                />
                <span className="task-text">{task.text}</span>
                <small className="task-date">{task.createdAt}</small>
              </div>
              <Button
                onClick={() => deleteTask(task.id)}
                variant="danger"
                size="small"
                className="btn-icon-only"
                title="Delete task"
              >
                ×
              </Button>
            </div>
          ))
        )}
      </div>

      {/* Clear Completed with Button Component */}
      {completedTasks > 0 && (
        <div className="clear-section">
          <Button
            onClick={clearCompletedTasks}
            variant="danger"
            size="medium"
          >
            Clear Completed ({completedTasks})
          </Button>
        </div>
      )}
    </div>
  );
};

export default TodoApp;