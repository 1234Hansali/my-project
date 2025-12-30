import React from 'react';
import useDocumentTitle from '../hooks/useDocumentTitle';
import './About.css';

/**
 * About Page component
 */
const About = () => {
  useDocumentTitle('About');

  // Using template literals for dynamic content
  const libraryStats = {
    founded: 2020,
    books: 8,
    members: 500,
    genres: 6
  };

  const yearsInService = new Date().getFullYear() - libraryStats.founded;

  // Using spread operator to create team member objects
  const teamMembers = [
    { id: 1, name: 'Sarah Johnson', role: 'Head Librarian', bio: 'Passionate about connecting readers with books' },
    { id: 2, name: 'Michael Chen', role: 'Digital Collections Manager', bio: 'Specializing in digital library systems' },
    { id: 3, name: 'Emily Rodriguez', role: 'Community Outreach', bio: 'Building bridges between books and community' }
  ];

  return (
    <div className="about-page">
      <section className="about-hero">
        <h1>About Book Library</h1>
        <p className="hero-tagline">Where stories come alive and knowledge never ends</p>
      </section>

      <section className="about-content">
        <div className="about-section">
          <h2>Our Mission</h2>
          <p>
            At Book Library, we believe that books have the power to transform lives, 
            spark imagination, and build communities. Our mission is to make quality 
            literature accessible to everyone, fostering a love for reading and 
            lifelong learning.
          </p>
          <p>
            Since our founding in {libraryStats.founded}, we've been dedicated to 
            curating an exceptional collection that spans classic literature, 
            contemporary fiction, and everything in between. We're proud to have 
            served our community for {yearsInService} {yearsInService === 1 ? 'year' : 'years'}.
          </p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📚</div>
            <div className="stat-number">{libraryStats.books}+</div>
            <div className="stat-label">Books Available</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-number">{libraryStats.members}+</div>
            <div className="stat-label">Active Members</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🎭</div>
            <div className="stat-number">{libraryStats.genres}+</div>
            <div className="stat-label">Genres</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⭐</div>
            <div className="stat-number">4.8</div>
            <div className="stat-label">Average Rating</div>
          </div>
        </div>

        <div className="about-section">
          <h2>What We Offer</h2>
          <div className="features-list">
            <div className="feature-item">
              <span className="feature-bullet">✓</span>
              <div>
                <h3>Diverse Collection</h3>
                <p>From timeless classics to modern bestsellers, our collection spans multiple genres and interests.</p>
              </div>
            </div>
            <div className="feature-item">
              <span className="feature-bullet">✓</span>
              <div>
                <h3>Digital Access</h3>
                <p>Browse our entire catalog online and check availability in real-time.</p>
              </div>
            </div>
            <div className="feature-item">
              <span className="feature-bullet">✓</span>
              <div>
                <h3>Community Events</h3>
                <p>Join book clubs, author talks, and reading programs throughout the year.</p>
              </div>
            </div>
            <div className="feature-item">
              <span className="feature-bullet">✓</span>
              <div>
                <h3>Personalized Recommendations</h3>
                <p>Get book suggestions tailored to your interests and reading history.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="about-section team-section">
          <h2>Meet Our Team</h2>
          <div className="team-grid">
            {teamMembers.map(({ id, name, role, bio }) => (
              <div key={id} className="team-card">
                <div className="team-avatar">{name.charAt(0)}</div>
                <h3>{name}</h3>
                <p className="team-role">{role}</p>
                <p className="team-bio">{bio}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="about-section values-section">
          <h2>Our Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <h3>📖 Accessibility</h3>
              <p>Making reading materials available to everyone, regardless of background or ability.</p>
            </div>
            <div className="value-card">
              <h3>🌟 Excellence</h3>
              <p>Maintaining the highest standards in our collection and services.</p>
            </div>
            <div className="value-card">
              <h3>🤝 Community</h3>
              <p>Building connections through the shared love of reading.</p>
            </div>
            <div className="value-card">
              <h3>💡 Innovation</h3>
              <p>Embracing new technologies while honoring traditional library values.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
