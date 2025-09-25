import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './NewPage.css';

const NewPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth(); // Using auth context!

  const handleGoBack = () => {
    navigate('/remote1');
  };

  return (
    <div className="new-page">
      <h1>Welcome {user.name}!</h1>
      <p>You're viewing this as: {user.role}</p>
      <div className="new-page-content">
        <div className="success-message">
          <h2>🎉 Routing & Auth Work!</h2>
          <p>User: {user.name} ({user.role})</p>
          <p>Department: {user.department || 'Development'}</p>
          <p>This auth data comes from the host via props → context!</p>
        </div>
        <button className="go-back-btn" onClick={handleGoBack}>
          ← Go Back to Home
        </button>
      </div>
    </div>
  );
};

export default NewPage;
