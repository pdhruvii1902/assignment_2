import { useState } from 'react';

function ConditionalDemo() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="p-4">
      <h2>Conditional Rendering Demo</h2>

      {isLoggedIn ? (
        <p className="text-success">✅ Welcome back, Dhruvi! You are logged in.</p>
      ) : (
        <p className="text-danger">❌ You are logged out. Please log in.</p>
      )}

      <button
        className="btn btn-primary"
        onClick={() => setIsLoggedIn(!isLoggedIn)}
      >
        {isLoggedIn ? 'Log Out' : 'Log In'}
      </button>
    </div>
  );
}

export default ConditionalDemo;