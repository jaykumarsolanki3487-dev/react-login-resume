import React, { useState } from 'react'; // React aur useState hook import karta hai
import Login from './Login.jsx'; // Login component import karta hai
import Resume from './Resume'; // Resume component import karta hai

function App() { // Main App component
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Track karta hai ki user logged in hai ya nahi (shuru mein false)

  return (
      <div>
        {isLoggedIn ? ( // Agar isLoggedIn true hai toh Resume dikhayega, warna Login
            <Resume onLogout={() => setIsLoggedIn(false)} /> // Logout dabane par isLoggedIn ko wapas false karta hai
        ) : (
            <Login onLoginSuccess={() => setIsLoggedIn(true)} /> // Login success par isLoggedIn ko true karta hai
        )}
      </div>
  );
}

export default App; // Main App component ko export karta hai