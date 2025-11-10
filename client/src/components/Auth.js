import React, { useState } from 'react';
import axios from 'axios';

const Auth = ({ setToken }) => {
  const [isLogin, setIsLogin] = useState(true);
  
  // State for both forms
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (isLogin) {
      // --- LOGIN LOGIC ---
      try {
        const response = await axios.post('/api/auth/login', {
          login: email, // We'll use the 'email' field for both email/username on login
          password
        });
        setToken(response.data.token);
        localStorage.setItem('authToken', response.data.token);
      } catch (err) {
        setError(err.response?.data?.msg || 'An error occurred during login.');
      }
    } else {
      // --- REGISTRATION LOGIC ---
      try {
        const response = await axios.post('/api/auth/register', {
          username,
          email,
          password
        });
        setToken(response.data.token);
        localStorage.setItem('authToken', response.data.token);
      } catch (err) {
        setError(err.response?.data?.msg || 'An error occurred during registration.');
      }
    }
  };

  return (
    <div style={{ margin: 'auto', width: '300px', marginTop: '100px', padding: '20px', border: '1px solid #ccc', borderRadius: '5px' }}>
      <h2>{isLogin ? 'Login' : 'Register'}</h2>
      <form onSubmit={handleSubmit}>
        {/* Show Username field only on Register form */}
        {!isLogin && (
          <div>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username"
              required
              style={{ width: '95%', padding: '8px', marginBottom: '10px' }}
            />
          </div>
        )}
        <div>
          <input
            type="email" // Use type="email" for better validation
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={isLogin ? "Email or Username" : "Email"}
            required
            style={{ width: '95%', padding: '8px', marginBottom: '10px' }}
          />
        </div>
        <div>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            required
            style={{ width: '95%', padding: '8px', marginBottom: '10px' }}
          />
        </div>
        <button type="submit" style={{ width: '100%', padding: '10px', cursor: 'pointer' }}>
          {isLogin ? 'Login' : 'Register'}
        </button>
        {error && <p style={{ color: 'red' }}>{error}</p>}
      </form>
      <button onClick={() => { setIsLogin(!isLogin); setError(''); }} style={{ background: 'none', border: 'none', color: 'blue', textDecoration: 'underline', cursor: 'pointer', marginTop: '10px' }}>
        {isLogin ? 'Need an account? Register' : 'Have an account? Login'}
      </button>
    </div>
  );
};

export default Auth;