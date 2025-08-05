import React from 'react';
import { useNavigate } from 'react-router-dom';

const BackButton = () => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(-1)}
      style={{
        backgroundColor: '#007bff',
        color: '#fff',
        padding: '8px 16px',
        borderRadius: '5px',
        border: 'none',
        cursor: 'pointer',
        marginBottom: '10px'
      }}
    >
      ⬅ Back
    </button>
  );
};

export default BackButton;