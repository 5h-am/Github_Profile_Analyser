import { useRouteError, Link } from 'react-router-dom';
import './ErrorBoundary.css';
import Analytics from '../assets/analytics.svg?react';

export default function ErrorBoundary() {
  const error = useRouteError();
  console.error('Route error caught by ErrorBoundary:', error);

  let errorMessage = 'An unexpected error occurred while loading data.';
  let statusCode = error?.status || 500;

  if (error?.status === 404) {
    errorMessage = 'User or requested resource was not found on GitHub.';
  } else if (error?.status === 403 || error?.status === 429) {
    errorMessage = 'GitHub API rate limit exceeded or access forbidden. Please try again later.';
  } else if (error?.data?.message) {
    errorMessage = error.data.message;
  } else if (error?.statusText) {
    errorMessage = error.statusText;
  } else if (error instanceof Error) {
    errorMessage = error.message;
  }

  return (
    <div className="error-page">
      <div className="error-card">
        <div className="error-logo">
          <Analytics />
        </div>
        <h2>Something went wrong</h2>
        <p className="error-status-badge">Status {statusCode}</p>
        <p className="error-description">{errorMessage}</p>
        <Link to="/" className="error-home-btn">
          Back to Search
        </Link>
      </div>
    </div>
  );
}
