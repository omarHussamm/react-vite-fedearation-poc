import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'

function AddTask({ onAddTask }) {
  const [taskTitle, setTaskTitle] = useState('')
  const [taskCategory, setTaskCategory] = useState('work')
  const [taskPriority, setTaskPriority] = useState('medium')
  const { user } = useAuth()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!taskTitle.trim()) return

    const newTask = {
      id: Date.now(),
      title: taskTitle.trim(),
      category: taskCategory,
      priority: taskPriority,
      completed: false,
      createdAt: new Date().toISOString(),
      assignedTo: user.name
    }

    onAddTask(newTask)
    setTaskTitle('')
  }

  return (
    <div className="add-task-section">
      <h3>➕ Add New Task</h3>
      <form onSubmit={handleSubmit} className="add-task-form">
        <div className="form-row">
          <input
            type="text"
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
            placeholder="Enter task description..."
            className="task-input"
            maxLength={100}
          />
          <button type="submit" className="add-btn" disabled={!taskTitle.trim()}>
            Add Task
          </button>
        </div>
        
        <div className="form-row">
          <select
            value={taskCategory}
            onChange={(e) => setTaskCategory(e.target.value)}
            className="task-select"
          >
            <option value="work">💼 Work</option>
            <option value="personal">👤 Personal</option>
            <option value="urgent">🔥 Urgent</option>
            <option value="ideas">💡 Ideas</option>
          </select>
          
          <select
            value={taskPriority}
            onChange={(e) => setTaskPriority(e.target.value)}
            className="task-select"
          >
            <option value="low">🟢 Low</option>
            <option value="medium">🟡 Medium</option>
            <option value="high">🔴 High</option>
          </select>
        </div>
      </form>
    </div>
  )
}

export default AddTask
