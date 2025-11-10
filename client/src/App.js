import React, { useState, useEffect } from 'react';
import Auth from './components/Auth';
import Chat from './components/Chat';
import './App.css';

function App() {
  // Initialize token from localStorage
  const [token, setToken] = useState(localStorage.getItem('authToken'));

  useEffect(() => {
    // This effect runs when the component mounts.
    // It's good practice to verify the token with the backend here,
    // but for now, we'll just trust the one in localStorage.
    const storedToken = localStorage.getItem('authToken');
    if (storedToken) {
      setToken(storedToken);
    }
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>UDP MERN Chat</h1>
      </header>
      <main>
        {/* Conditionally render the Chat or Auth component based on token presence */}
        {token ? <Chat setToken={setToken} /> : <Auth setToken={setToken} />}
      </main>
    </div>
  );
}

export default App;