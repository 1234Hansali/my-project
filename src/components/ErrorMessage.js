import React from 'react';
import './ErrorMessage.css';

/**
 * Reusable Error Message component
 * @param {Object} props
 * @param {string} props.message - Error message to display
 */
const ErrorMessage = ({ message }) => {
  return (
    <div className="error-container">
      <div className="error-icon">⚠️</div>
      <h3 className="error-title">Oops! Something went wrong</h3>
      <p className="error-message">{message}</p>
      <button 
        className="error-button" 
        onClick={() => window.location.reload()}
      >
        Try Again
      </button>
    </div>
  );
};

export default ErrorMessage;
