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
        background: `url(${process.env.PUBLIC_URL}/3d-vertical-background-with-abstract-style.jpg)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        padding: '20px',
        minHeight: '100vh',
      }}
    >
      {/* Coin */}
      <div
        className="coin-container"
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: '20px',
        }}
      >
        <div
          className="coin"
          style={{
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          <div
            className="shine"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
            }}
          ></div>
          <img
            src={`${process.env.PUBLIC_URL}/zimwaylogo.jpg`}
            alt="Zimway Logo"
            className="coin-logo"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        </div>
      </div>

      {/* Bars */}
      <div
        className="bars"
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: '20px',
          gap: '6px',
        }}
      >
        <div className="bar" style={{ width: '10px', height: '30px', background: '#fff', borderRadius: '4px' }}></div>
        <div className="bar" style={{ width: '10px', height: '30px', background: '#fff', borderRadius: '4px' }}></div>
        <div className="bar" style={{ width: '10px', height: '30px', background: '#fff', borderRadius: '4px' }}></div>
      </div>

      {/* Company Name */}
      <div
        className="company-name"
        style={{
          fontSize: 'clamp(16px, 4vw, 28px)',
          fontWeight: 'bold',
          color: '#fff',
          textShadow: '1px 1px 3px rgba(0,0,0,0.7)',
          maxWidth: '90%',
          lineHeight: '1.3',
        }}
      >
        Zimway Integrated & Investment Limited
      </div>
    </div>
  );
};

export default Preloader;
