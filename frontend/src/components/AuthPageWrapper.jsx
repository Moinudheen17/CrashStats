import React from 'react';

function AuthPageWrapper({ children }) {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(to right, #f0f2f5, #e4e9f0)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20,
    }}>
      <div style={{
        backgroundColor: '#fff',
        borderRadius: 12,
        boxShadow: '0 0 30px rgba(0,0,0,0.05)',
        padding: '30px 40px',
        width: '100%',
        maxWidth: '420px',
      }}>
        {children}
      </div>
    </div>
  );
}

export default AuthPageWrapper;
