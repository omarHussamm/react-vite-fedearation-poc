import { useState } from 'react'
import { BrowserRouter, useLocation } from 'react-router-dom'
import './App.css'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import TaskStats from './components/TaskStats'
import AddTask from './components/AddTask'
import TaskList from './components/TaskList'

// Remote 3 Auth Header
function Remote3Header() {
  const { user, isAuthenticated } = useAuth()
  
  if (!isAuthenticated) return null
  
  return (
    <div className="remote3-auth-header">
      <img src={user.avatar} alt="User" className="auth-avatar" />
      <div className="auth-info">
        <span className="auth-name">{user.name}</span>
        <span className="auth-role">{user.role} • Task Manager</span>
      </div>
      <div className="header-badge">
        <span className="badge-icon">✅</span>
        <span className="badge-text">Remote 3</span>
      </div>
    </div>
  )
}

// Initial sample tasks
const initialTasks = [
  {
    id: 1,
    title: 'Setup micro-frontend authentication system',
    category: 'work',
    priority: 'high',
    completed: true,
    createdAt: '2024-01-15T10:30:00.000Z',
    assignedTo: 'John Doe'
  },
  {
    id: 2,
    title: 'Implement task management interface',
    category: 'work',
    priority: 'medium',
    completed: false,
    createdAt: '2024-01-16T14:20:00.000Z',
    assignedTo: 'John Doe'
  },
  {
    id: 3,
    title: 'Review module federation architecture',
    category: 'work',
    priority: 'low',
    completed: false,
    createdAt: '2024-01-17T09:15:00.000Z',
    assignedTo: 'John Doe'
  },
  {
    id: 4,
    title: 'Plan weekend activities',
    category: 'personal',
    priority: 'low',
    completed: false,
    createdAt: '2024-01-17T16:45:00.000Z',
    assignedTo: 'John Doe'
  }
]

// Main Task Management App
function TaskManagerApp() {
  const [tasks, setTasks] = useState(initialTasks)
  const { user } = useAuth()

  const handleAddTask = (newTask) => {
    setTasks(prevTasks => [newTask, ...prevTasks])
  }

  const handleToggleTask = (taskId) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId
          ? { ...task, completed: !task.completed }
          : task
      )
    )
  }

  const handleDeleteTask = (taskId) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId))
  }

  return (
    <div className="task-manager-app">
      <Remote3Header />
      
      <div className="app-content">
        <div className="app-header">
          <h1>📋 Task Manager</h1>
          <p>Stay organized and productive, {user.name}!</p>
        </div>

        <TaskStats tasks={tasks} />
        
        <div className="task-management">
          <AddTask onAddTask={handleAddTask} />
          <TaskList 
            tasks={tasks}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
          />
        </div>
      </div>
    </div>
  )
}

// Conditional Router Wrapper
function ConditionalRouter({ children }) {
  let hasRouterContext = false
  try {
    useLocation()
    hasRouterContext = true
  } catch {
    hasRouterContext = false
  }

  if (!hasRouterContext) {
    return <BrowserRouter>{children}</BrowserRouter>
  }
  
  return children
}

// Main App Component
function App({ authData }) {
  return (
    <AuthProvider authData={authData}>
      <ConditionalRouter>
        <TaskManagerApp />
      </ConditionalRouter>
    </AuthProvider>
  )
}

export default App
