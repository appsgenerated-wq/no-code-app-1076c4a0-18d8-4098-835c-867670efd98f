import React, { useState, useEffect } from 'react';
import Manifest from '@mnfst/sdk';
import LandingPage from './screens/LandingPage';
import DashboardPage from './screens/DashboardPage';
import config from './constants.js';
import './index.css';

function App() {
  const [user, setUser] = useState(null);
  const [currentScreen, setCurrentScreen] = useState('landing');
  const [loading, setLoading] = useState(true);
  const [backendStatus, setBackendStatus] = useState(false);

  const manifest = new Manifest(config.BACKEND_URL);

  useEffect(() => {
    // Health Check
    fetch('/api/health')
      .then(res => setBackendStatus(res.ok))
      .catch(() => setBackendStatus(false));

    // Check if user is already logged in
    manifest.from('user').me()
      .then(userData => {
        if (userData) {
          setUser(userData);
          setCurrentScreen('dashboard');
        }
      })
      .catch(() => {
        setUser(null);
        setCurrentScreen('landing');
      })
      .finally(() => setLoading(false));
  }, []);

  const login = async (email, password) => {
    await manifest.login(email, password);
    const userData = await manifest.from('user').me();
    setUser(userData);
    setCurrentScreen('dashboard');
  };

  const signup = async (email, password, name) => {
    await manifest.from('user').signup({ email, password, name, role: 'customer' });
    // After signup, automatically log in the user
    await manifest.login(email, password);
    const userData = await manifest.from('user').me();
    setUser(userData);
    setCurrentScreen('dashboard');
  };

  const logout = async () => {
    await manifest.logout();
    setUser(null);
    setCurrentScreen('landing');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center text-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
          <p className="mt-4 text-gray-400">Connecting to Mars Colony Network...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 font-sans">
      {currentScreen === 'landing' ? (
        <LandingPage onLogin={login} onSignup={signup} backendStatus={backendStatus} />
      ) : (
        <DashboardPage user={user} onLogout={logout} manifest={manifest} backendStatus={backendStatus} />
      )}
    </div>
  );
}

export default App;
