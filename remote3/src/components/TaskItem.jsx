function TaskItem({ task, onToggleTask, onDeleteTask }) {
  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high': return '🔴'
      case 'medium': return '🟡'
      case 'low': return '🟢'
      default: return '⚪'
    }
  }

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'work': return '💼'
      case 'personal': return '👤'
      case 'urgent': return '🔥'
      case 'ideas': return '💡'
      default: return '📋'
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-main">
        <button 
          className="task-checkbox"
          onClick={() => onToggleTask(task.id)}
          aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
        >
          {task.completed ? '✅' : '⚪'}
        </button>
        
        <div className="task-content">
          <div className="task-title">
            {task.title}
          </div>
          <div className="task-meta">
            <span className="task-category">
              {getCategoryIcon(task.category)} {task.category}
            </span>
            <span className="task-priority">
              {getPriorityIcon(task.priority)} {task.priority}
            </span>
            <span className="task-date">
              📅 {formatDate(task.createdAt)}
            </span>
            <span className="task-assignee">
              👤 {task.assignedTo}
            </span>
          </div>
        </div>
      </div>
      
      <div className="task-actions">
        <button 
          className="delete-btn"
          onClick={() => onDeleteTask(task.id)}
          aria-label="Delete task"
          title="Delete task"
        >
          🗑️
        </button>
      </div>
    </div>
  )
}

export default TaskItem
