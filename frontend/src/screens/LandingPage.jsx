import React, { useState } from 'react';
import config from '../constants.js';
import { RocketLaunchIcon, ChevronRightIcon } from '@heroicons/react/24/solid';

const LandingPage = ({ onLogin, onSignup, backendStatus }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: 'customer@mars.com',
    password: 'password123',
    name: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isLogin) {
        await onLogin(formData.email, formData.password);
      } else {
        await onSignup(formData.email, formData.password, formData.name);
      }
    } catch (err) {
      setError(err.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4">
        <div className="absolute top-4 right-4 flex items-center space-x-2">
          <div className={`w-3 h-3 rounded-full ${backendStatus ? 'bg-green-500' : 'bg-red-500'}`}></div>
          <span className="text-sm text-gray-400">{backendStatus ? 'System Online' : 'System Offline'}</span>
        </div>

      <div className="text-center mb-8">
        <RocketLaunchIcon className="h-16 w-16 mx-auto text-red-500 mb-4" />
        <h1 className="text-5xl font-bold mb-2">MarsDash</h1>
        <p className="text-xl text-gray-400">Food Delivery, Deployed from Orbit.</p>
      </div>

      <div className="w-full max-w-md bg-gray-800 rounded-lg shadow-2xl p-8 border border-gray-700">
        <div className="flex mb-6 bg-gray-700 rounded-lg p-1">
          <button
            onClick={() => setIsLogin(true)}
            className={`w-1/2 py-2 text-center font-semibold rounded-md transition-all ${isLogin ? 'bg-red-600 text-white' : 'text-gray-300'}`}
          >
            Login
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`w-1/2 py-2 text-center font-semibold rounded-md transition-all ${!isLogin ? 'bg-red-600 text-white' : 'text-gray-300'}`}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
                placeholder="Elon Musk"
                required={!isLogin}
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Email Address</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
              placeholder="your@email.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Password</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => handleInputChange('password', e.target.value)}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
              placeholder="Enter your password"
              required
            />
          </div>

          {error && <p className="text-red-400 text-sm text-center">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex justify-center items-center bg-red-600 text-white py-2.5 px-4 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-red-500 disabled:opacity-50 transition-colors"
          >
            {loading ? 'Transmitting...' : (isLogin ? 'Login to MarsDash' : 'Create Account')}
            {!loading && <ChevronRightIcon className="h-5 w-5 ml-2" />}
          </button>
        </form>

        <div className="mt-6 p-4 bg-gray-700 rounded-md border border-gray-600">
            <h4 className="text-sm font-medium text-gray-300 mb-2">Demo Credentials:</h4>
            <div className="text-sm text-gray-400 space-y-1">
                <p><span className="font-semibold">Customer:</span> customer@mars.com</p>
                <p><span className="font-semibold">Rover:</span> rover@mars.com</p>
                <p><span className="font-semibold">Password:</span> password123</p>
            </div>
        </div>
      </div>
      <div className="mt-8 text-center">
          <a href={`${config.BACKEND_URL}/admin`} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-red-500 underline text-sm transition-colors">
            Admin Control Panel
          </a>
      </div>
    </div>
  );
};

export default LandingPage;
