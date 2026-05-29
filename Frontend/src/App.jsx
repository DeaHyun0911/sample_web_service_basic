import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import EmployeeList from './components/EmployeeList';
import './index.css'; // Make sure the styles are imported

const App = () => {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [username, setUsername] = useState(localStorage.getItem('username') || '');

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
      localStorage.setItem('username', username);
    } else {
      localStorage.removeItem('token');
      localStorage.removeItem('username');
    }
  }, [token, username]);

  const handleLogin = (newToken, newUsername) => {
    setToken(newToken);
    setUsername(newUsername);
  };

  const handleLogout = () => {
    setToken('');
    setUsername('');
  };

  return (
    <div className="app-container">
      {!token ? (
        <Login onLogin={handleLogin} />
      ) : (
        <EmployeeList token={token} username={username} onLogout={handleLogout} />
      )}
    </div>
  );
};

export default App;
