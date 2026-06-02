import React, { useState, useEffect } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Notes from './components/Notes';
import AptitudeTest from './components/AptitudeTest';
import MockInterview from './components/MockInterview';
import Progress from './components/Progress';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [activePage, setActivePage] = useState('dashboard');
  const [isAuthReady, setIsAuthReady] = useState(false);

  useEffect(() => {
    const restoreSession = async () => {
      const token = localStorage.getItem('authToken');

      if (!token) {
        setIsAuthReady(true);
        return;
      }

      try {
        const response = await fetch('/api/auth/me', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error('Session invalid');
        }

        const data = await response.json();
        setCurrentUser(data.user);
        localStorage.setItem('currentUser', JSON.stringify(data.user));
      } catch (error) {
        localStorage.removeItem('currentUser');
        localStorage.removeItem('authToken');
      } finally {
        setIsAuthReady(true);
      }
    };

    restoreSession();
  }, []);

  const handleLogin = ({ user, token }) => {
    localStorage.setItem('currentUser', JSON.stringify(user));
    localStorage.setItem('authToken', token);
    setCurrentUser(user);
    setActivePage('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('authToken');
    setCurrentUser(null);
    setActivePage('dashboard');
  };

  if (!isAuthReady) {
    return (
      <div className="login-page">
        <div className="login-card">
          <div className="login-header">
            <div className="login-logo">🎓</div>
            <h1>Placement Preparation Portal</h1>
            <p>Checking your session...</p>
          </div>
        </div>
      </div>
    );
  }

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <Dashboard user={currentUser} setActivePage={setActivePage} />;
      case 'notes':
        return <Notes />;
      case 'aptitude':
        return <AptitudeTest user={currentUser} />;
      case 'mock':
        return <MockInterview user={currentUser} />;
      case 'progress':
        return <Progress user={currentUser} />;
      default:
        return <Dashboard user={currentUser} setActivePage={setActivePage} />;
    }
  };

  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app">
      <Navbar
        user={currentUser}
        activePage={activePage}
        setActivePage={setActivePage}
        onLogout={handleLogout}
      />
      <main className="main-content">
        <div className="container">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}

export default App;
