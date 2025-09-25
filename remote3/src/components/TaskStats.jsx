import { useAuth } from '../contexts/AuthContext'

function TaskStats({ tasks }) {
  const { user } = useAuth()
  
  const totalTasks = tasks.length
  const completedTasks = tasks.filter(task => task.completed).length
  const activeTasks = totalTasks - completedTasks
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0

  return (
    <div className="task-stats">
      <h2>📊 {user.name}'s Task Overview</h2>
      <div className="stats-grid">
        <div className="stat-card total">
          <div className="stat-number">{totalTasks}</div>
          <div className="stat-label">Total Tasks</div>
        </div>
        <div className="stat-card active">
          <div className="stat-number">{activeTasks}</div>
          <div className="stat-label">Active</div>
        </div>
        <div className="stat-card completed">
          <div className="stat-number">{completedTasks}</div>
          <div className="stat-label">Completed</div>
        </div>
        <div className="stat-card rate">
          <div className="stat-number">{completionRate}%</div>
          <div className="stat-label">Completion</div>
        </div>
      </div>
    </div>
  )
}

export default TaskStats
