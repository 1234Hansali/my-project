import React from 'react';
import { Link } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle';
import './Home.css';

/**
 * Home Page component
 */
const Home = () => {
  useDocumentTitle('Home');

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to Book Library</h1>
          <p className="hero-subtitle">
            Your personal digital collection manager for all your favorite books
          </p>
          <p className="hero-description">
            Explore our curated collection of classics, discover new favorites, 
            and keep track of your reading journey. From timeless literature to 
            modern masterpieces, find your next great read here.
          </p>
          <div className="hero-buttons">
            <Link to="/books" className="btn btn-primary">
              Browse Books
            </Link>
            <Link to="/about" className="btn btn-secondary">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="features-container">
          <h2 className="section-title">Why Choose Our Library?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📖</div>
              <h3>Curated Collection</h3>
              <p>Handpicked selection of classic and contemporary literature</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔍</div>
              <h3>Easy Discovery</h3>
              <p>Find books by genre, author, or explore detailed descriptions</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⭐</div>
              <h3>Ratings & Reviews</h3>
              <p>See ratings and make informed reading choices</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📚</div>
              <h3>Track Availability</h3>
              <p>Check which books are currently available for reading</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="cta-content">
          <h2>Ready to Start Reading?</h2>
          <p>Explore our collection and find your next favorite book today!</p>
          <Link to="/books" className="btn btn-large">
            View All Books
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
