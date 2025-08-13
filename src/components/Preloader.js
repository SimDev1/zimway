import React, { useEffect, useState } from 'react';
import './Preloader.css'; // Custom CSS for animations & styles

const Preloader = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((old) => (old >= 100 ? 100 : old + 2));
    }, 100);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className="preloader"
      style={{
        backgroundImage: `url('/3d-vertical-background-with-abstract-style.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Coin */}
      <div className="coin-container">
        <div className="coin">
          <div className="shine"></div>
          <img
            src="/zimwaylogo.jpg"
            alt="Zimway Logo"
            className="coin-logo"
          />
        </div>
      </div>

      {/* Bars */}
      <div className="bars">
        <div className="bar"></div>
        <div className="bar"></div>
        <div className="bar"></div>
      </div>

      {/* Company Name */}
      <div className="company-name">
        Zimway Integrated & Investment Limited
      </div>
    </div>
  );
};

export default Preloader;
