import React from 'react';
import { Link } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle';
import './NotFound.css';

/**
 * NotFound component for 404 errors
 */
const NotFound = () => {
  useDocumentTitle('Page Not Found');

  return (
    <div className="not-found-page">
      <div className="not-found-content">
        <h1 className="error-code">404</h1>
        <h2 className="error-title">Page Not Found</h2>
        <p className="error-description">
          Oops! The page you're looking for seems to have gone missing. 
          It might have been moved, deleted, or perhaps it never existed.
        </p>
        <div className="error-icon">📚</div>
        <p className="error-suggestion">
          But don't worry! Our library has plenty of other pages to explore.
        </p>
        <div className="error-actions">
          <Link to="/" className="btn-home">
            Go Home
          </Link>
          <Link to="/books" className="btn-books">
            Browse Books
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
