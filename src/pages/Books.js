import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import useDocumentTitle from '../hooks/useDocumentTitle';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import './Books.css';

/**
 * Books Page component - displays list of books with filtering
 */
const Books = () => {
  useDocumentTitle('Books');
  const { data: books, loading, error } = useFetch('/data/books.json', 800);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;
  if (!books) return <ErrorMessage message="No books found" />;

  // Get unique genres using Set and array methods
  const genres = ['All', ...new Set(books.map(book => book.genre))];

  // Filter books based on search term and genre using array methods
  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre = selectedGenre === 'All' || book.genre === selectedGenre;
    return matchesSearch && matchesGenre;
  });

  // Calculate statistics using reduce
  const stats = books.reduce((acc, book) => {
    acc.total++;
    if (book.available) acc.available++;
    acc.totalPages += book.pages;
    return acc;
  }, { total: 0, available: 0, totalPages: 0 });

  return (
    <div className="books-page">
      <div className="books-header">
        <h1>Our Book Collection</h1>
        <p className="books-stats">
          {stats.total} books • {stats.available} available • {stats.totalPages.toLocaleString()} total pages
        </p>
      </div>

      <div className="books-filters">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search by title or author..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="genre-filters">
          {genres.map(genre => (
            <button
              key={genre}
              className={`genre-btn ${selectedGenre === genre ? 'active' : ''}`}
              onClick={() => setSelectedGenre(genre)}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      {filteredBooks.length === 0 ? (
        <div className="no-results">
          <p>No books found matching your criteria.</p>
        </div>
      ) : (
        <div className="books-grid">
          {filteredBooks.map(({ id, title, author, genre, year, coverImage, rating, available, pages }) => (
            <div key={id} className="book-card">
              <div className="book-image-container">
                <img src={coverImage} alt={`Cover of ${title}`} className="book-image" />
                <div className={`availability-badge ${available ? 'available' : 'unavailable'}`}>
                  {available ? 'Available' : 'Checked Out'}
                </div>
              </div>
              <div className="book-info">
                <h3 className="book-title">{title}</h3>
                <p className="book-author">by {author}</p>
                <div className="book-meta">
                  <span className="book-genre">{genre}</span>
                  <span className="book-year">{year}</span>
                </div>
                <div className="book-details">
                  <span className="book-rating">⭐ {rating}</span>
                  <span className="book-pages">{pages} pages</span>
                </div>
                <Link to={`/books/${id}`} className="view-details-btn">
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Books;
