import React from 'react';
import WhispersUI from './WhispersUI';

const WhispersTest: React.FC = () => {
  return (
    <div style={{ 
      background: '#000000', 
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-start',
      padding: '20px 0'
    }}>
      <WhispersUI />
    </div>
  );
};

export default WhispersTest;
