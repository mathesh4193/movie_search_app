import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getMovieDetails } from '../services/api';

const MovieDetails = ({ onToggleFavorite, isFavorite }) => {
  const { imdbID } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        const result = await getMovieDetails(imdbID);
        
        if (result.success) {
          setMovie(result.data);
        } else {
          setError(result.error);
        }
      } catch (err) {
        setError('Failed to fetch movie details');
      } finally {
        setLoading(false);
      }
    };

    if (imdbID) {
      fetchMovieDetails();
    }
  }, [imdbID]);

  const handleFavoriteClick = () => {
    if (movie) {
      onToggleFavorite(movie);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center min-h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Error</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <Link
            to="/"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Search
          </Link>
        </div>
      </div>
    );
  }

  if (!movie) {
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-blue-600 hover:text-blue-800 transition-colors"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="md:flex">
          {/* Movie Poster */}
          <div className="md:w-1/3">
            <img
              src={movie.Poster !== 'N/A' ? movie.Poster : '/placeholder-poster.svg'}
              alt={movie.Title}
              className="w-full h-auto object-cover"
              onError={(e) => {
                e.target.src = '/placeholder-poster.svg';
              }}
            />
          </div>

          {/* Movie Information */}
          <div className="md:w-2/3 p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{movie.Title}</h1>
                <div className="flex items-center space-x-4 text-gray-600 mb-4">
                  <span>{movie.Year}</span>
                  <span>•</span>
                  <span>{movie.Runtime}</span>
                  <span>•</span>
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm font-medium capitalize">
                    {movie.Type}
                  </span>
                </div>
              </div>
              
              <button
                onClick={handleFavoriteClick}
                className="flex-shrink-0 bg-white border-2 border-gray-300 hover:border-red-500 rounded-full p-3 transition-colors"
                title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
              >
                <svg
                  className={`w-6 h-6 ${isFavorite ? 'text-red-500 fill-current' : 'text-gray-400'}`}
                  fill={isFavorite ? 'currentColor' : 'none'}
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </button>
            </div>

            {/* Ratings */}
            {movie.Ratings && movie.Ratings.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Ratings</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {movie.Ratings.map((rating, index) => (
                    <div key={index} className="bg-gray-50 p-3 rounded-lg">
                      <div className="font-medium text-gray-900">{rating.Source}</div>
                      <div className="text-2xl font-bold text-blue-600">{rating.Value}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Plot */}
            {movie.Plot && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Plot</h3>
                <p className="text-gray-700 leading-relaxed">{movie.Plot}</p>
              </div>
            )}

            {/* Additional Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {movie.Genre && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Genre</h3>
                  <p className="text-gray-700">{movie.Genre}</p>
                </div>
              )}

              {movie.Director && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Director</h3>
                  <p className="text-gray-700">{movie.Director}</p>
                </div>
              )}

              {movie.Writer && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Writer</h3>
                  <p className="text-gray-700">{movie.Writer}</p>
                </div>
              )}

              {movie.Actors && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Cast</h3>
                  <p className="text-gray-700">{movie.Actors}</p>
                </div>
              )}

              {movie.Language && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Language</h3>
                  <p className="text-gray-700">{movie.Language}</p>
                </div>
              )}

              {movie.Country && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Country</h3>
                  <p className="text-gray-700">{movie.Country}</p>
                </div>
              )}

              {movie.Awards && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Awards</h3>
                  <p className="text-gray-700">{movie.Awards}</p>
                </div>
              )}

              {movie.BoxOffice && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Box Office</h3>
                  <p className="text-gray-700">{movie.BoxOffice}</p>
                </div>
              )}
            </div>

            {/* IMDb Link */}
            {movie.imdbID && (
              <div className="mt-6 pt-6 border-t border-gray-200">
                <a
                  href={`https://www.imdb.com/title/${movie.imdbID}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center bg-yellow-500 text-black px-4 py-2 rounded-lg hover:bg-yellow-600 transition-colors"
                >
                  <span className="font-bold mr-2">IMDb</span>
                  View on IMDb
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails; 