import { useAuth } from '../contexts/AuthContext'

const MyProfile = () => {
  const { user, logout } = useAuth()

  return (
    <div className="profile-page">
      <div className="profile-header">
        <img src={user.avatar} alt="Profile" className="profile-avatar" />
        <div className="profile-info">
          <h1>{user.name}</h1>
          <p className="profile-role">{user.role}</p>
        </div>
      </div>
      
      <div className="profile-details">
        <div className="detail-item">
          <label>Email</label>
          <span>{user.email}</span>
        </div>
        <div className="detail-item">
          <label>Department</label>
          <span>{user.department}</span>
        </div>
        <div className="detail-item">
          <label>Join Date</label>
          <span>{user.joinDate}</span>
        </div>
      </div>
      
      <button className="logout-btn" onClick={logout}>
        Logout
      </button>
    </div>
  )
}

export default MyProfile