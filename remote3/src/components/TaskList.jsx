import { useState } from 'react'
import TaskItem from './TaskItem'

function TaskList({ tasks, onToggleTask, onDeleteTask }) {
  const [filter, setFilter] = useState('all')
  const [sortBy, setSortBy] = useState('newest')

  const filterTasks = (tasks) => {
    switch (filter) {
      case 'active':
        return tasks.filter(task => !task.completed)
      case 'completed':
        return tasks.filter(task => task.completed)
      default:
        return tasks
    }
  }

  const sortTasks = (tasks) => {
    switch (sortBy) {
      case 'oldest':
        return [...tasks].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
      case 'priority':
        const priorityOrder = { high: 3, medium: 2, low: 1 }
        return [...tasks].sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority])
      case 'category':
        return [...tasks].sort((a, b) => a.category.localeCompare(b.category))
      default: // newest
        return [...tasks].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    }
  }

  const filteredAndSortedTasks = sortTasks(filterTasks(tasks))

  return (
    <div className="task-list-section">
      <div className="task-list-header">
        <h3>📝 Task List ({filteredAndSortedTasks.length})</h3>
        
        <div className="task-controls">
          <div className="filter-buttons">
            <button 
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All ({tasks.length})
            </button>
            <button 
              className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
              onClick={() => setFilter('active')}
            >
              Active ({tasks.filter(t => !t.completed).length})
            </button>
            <button 
              className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
              onClick={() => setFilter('completed')}
            >
              Done ({tasks.filter(t => t.completed).length})
            </button>
          </div>
          
          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select"
          >
            <option value="newest">🕒 Newest First</option>
            <option value="oldest">🕐 Oldest First</option>
            <option value="priority">⚡ By Priority</option>
            <option value="category">📁 By Category</option>
          </select>
        </div>
      </div>

      <div className="task-list">
        {filteredAndSortedTasks.length === 0 ? (
          <div className="empty-state">
            {filter === 'all' ? (
              <>
                <div className="empty-icon">📝</div>
                <h3>No tasks yet!</h3>
                <p>Create your first task to get started organizing your work.</p>
              </>
            ) : filter === 'active' ? (
              <>
                <div className="empty-icon">🎉</div>
                <h3>All caught up!</h3>
                <p>You have no active tasks. Great job!</p>
              </>
            ) : (
              <>
                <div className="empty-icon">✅</div>
                <h3>No completed tasks</h3>
                <p>Complete some tasks to see them here.</p>
              </>
            )}
          </div>
        ) : (
          filteredAndSortedTasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onToggleTask={onToggleTask}
              onDeleteTask={onDeleteTask}
            />
          ))
        )}
      </div>
    </div>
  )
}

export default TaskList
