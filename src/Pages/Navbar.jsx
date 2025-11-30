import React, { useState, useEffect } from 'react';
import '../App.css';

function Navbar() {
  const [darkMode, setDarkMode] = useState(false);

  // Apply dark mode class to body
  useEffect(() => {
    if(darkMode){
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h2 className="logo">CareerScribe</h2>
      </div>


      <div className="navbar-right">
        <button
          className="toggle-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? ' Light Mode' : ' Dark Mode'}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
