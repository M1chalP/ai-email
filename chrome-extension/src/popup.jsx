import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const Popup = () => {
  const [backendStatus, setBackendStatus] = useState('checking');
  const [backendMessage, setBackendMessage] = useState('Checking backend status...');

  const checkBackendStatus = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/replies/health');

      if (response.ok) {
        setBackendStatus('online');
        setBackendMessage('Backend is running!');
      } else {
        throw new Error('Backend not responding');
      }
    } catch (error) {
      setBackendStatus('offline');
      setBackendMessage('Backend is not running. Please start your Spring Boot application.');
    }
  };

  useEffect(() => {
    checkBackendStatus();
  }, []);

  return (
    <div className="w-80 bg-gradient-to-br from-blue-500 to-purple-600 p-5">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-3xl">✨</span>
          <h1 className="text-xl font-bold text-gray-800">AI Email Reply</h1>
        </div>

        <div
          className={`p-3 rounded-lg mb-4 border-l-4 ${
            backendStatus === 'online'
              ? 'bg-green-50 border-green-500'
              : backendStatus === 'offline'
              ? 'bg-red-50 border-red-500'
              : 'bg-blue-50 border-blue-500'
          }`}
        >
          <div className="flex items-start gap-2">
            <span className="text-lg">
              {backendStatus === 'online'
                ? '✅'
                : backendStatus === 'offline'
                ? '❌'
                : '⏳'}
            </span>
            <div>
              <p className="font-semibold text-sm text-gray-800">
                Status: {backendStatus === 'online' ? 'Active' : backendStatus === 'offline' ? 'Offline' : 'Checking...'}
              </p>
              <p className="text-xs text-gray-600 mt-1">{backendMessage}</p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="text-base font-semibold text-gray-800">How to use:</h2>
          <ol className="text-sm text-gray-700 space-y-2 list-decimal list-inside">
            <li>
              Make sure the backend is running on{' '}
              <code className="px-1 py-0.5 bg-gray-100 rounded text-xs">
                localhost:8080
              </code>
            </li>
            <li>Open Gmail and navigate to an email</li>
            <li>Click "Reply" to start composing</li>
            <li>
              Look for the <strong>"✨ AI Reply"</strong> button
            </li>
            <li>Type your instructions and click Generate!</li>
          </ol>
        </div>

        <div className="mt-5 pt-4 border-t border-gray-200 text-center">
          <p className="text-xs text-gray-500">
            Made with Spring Boot, React & OpenAI
          </p>
        </div>

        {backendStatus === 'offline' && (
          <button
            onClick={checkBackendStatus}
            className="mt-4 w-full px-4 py-2 bg-blue-500 text-white text-sm font-medium
                       rounded-lg hover:bg-blue-600 transition-colors duration-200"
          >
            Retry Connection
          </button>
        )}
      </div>
    </div>
  );
};

document.addEventListener('DOMContentLoaded', () => {
  const root = createRoot(document.getElementById('root'));
  root.render(<Popup />);
});
