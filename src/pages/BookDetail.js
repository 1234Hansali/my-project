import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import useDocumentTitle from '../hooks/useDocumentTitle';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import './BookDetail.css';

/**
 * BookDetail Page component - displays detailed information about a specific book
 * Uses dynamic routing with useParams()
 */
const BookDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: books, loading, error } = useFetch('/data/books.json', 600);

  // Find the specific book using array.find()
  const book = books?.find(b => b.id === parseInt(id));

  useDocumentTitle(book?.title || 'Book Details');

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;
  if (!book) {
    return (
      <div className="book-detail-page">
        <div className="not-found-book">
          <h2>Book Not Found</h2>
          <p>The book you're looking for doesn't exist in our collection.</p>
          <Link to="/books" className="btn-back">Back to Books</Link>
        </div>
      </div>
    );
  }

  // Destructure book properties
  const {
    title,
    author,
    genre,
    year,
    isbn,
    pages,
    description,
    coverImage,
    rating,
    available
  } = book;

  // Get related books using filter and slice
  const relatedBooks = books
    .filter(b => b.genre === genre && b.id !== book.id)
    .slice(0, 3);

  return (
    <div className="book-detail-page">
      <button onClick={() => navigate(-1)} className="back-button">
        ← Back
      </button>

      <div className="book-detail-container">
        <div className="book-detail-image">
          <img src={coverImage} alt={`Cover of ${title}`} />
          <div className={`status-badge ${available ? 'available' : 'unavailable'}`}>
            {available ? '✓ Available' : '✗ Checked Out'}
          </div>
        </div>

        <div className="book-detail-content">
          <h1 className="detail-title">{title}</h1>
          <p className="detail-author">by {author}</p>

          <div className="detail-rating">
            <span className="rating-stars">{'⭐'.repeat(Math.round(rating))}</span>
            <span className="rating-number">{rating} / 5</span>
          </div>

          <div className="detail-info-grid">
            <div className="info-item">
              <span className="info-label">Genre:</span>
              <span className="info-value">{genre}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Published:</span>
              <span className="info-value">{year}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Pages:</span>
              <span className="info-value">{pages}</span>
            </div>
            <div className="info-item">
              <span className="info-label">ISBN:</span>
              <span className="info-value">{isbn}</span>
            </div>
          </div>

          <div className="detail-description">
            <h3>Description</h3>
            <p>{description}</p>
          </div>

          <div className="detail-actions">
            {available ? (
              <button className="btn-primary btn-action">
                Borrow This Book
              </button>
            ) : (
              <button className="btn-disabled btn-action" disabled>
                Currently Unavailable
              </button>
            )}
            <Link to="/contact" className="btn-secondary btn-action">
              Contact Librarian
            </Link>
          </div>
        </div>
      </div>

      {relatedBooks.length > 0 && (
        <div className="related-books">
          <h2>More Books in {genre}</h2>
          <div className="related-books-grid">
            {relatedBooks.map(({ id: relatedId, title: relatedTitle, author: relatedAuthor, coverImage: relatedCover }) => (
              <Link 
                key={relatedId} 
                to={`/books/${relatedId}`} 
                className="related-book-card"
              >
                <img src={relatedCover} alt={`Cover of ${relatedTitle}`} />
                <div className="related-book-info">
                  <h4>{relatedTitle}</h4>
                  <p>{relatedAuthor}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default BookDetail;
