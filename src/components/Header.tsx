import React from 'react';
import '../styles/Header.css';

/**
 * Header component with title and description
 */
const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="title">Gothic Literary Journeys</h1>
        <p className="subtitle">
          Explore the life paths of the masters of Gothic and Romantic literature
        </p>
      </div>
      <div className="decorative-line"></div>
    </header>
  );
};

export default Header;
