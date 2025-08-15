
import React, { useState } from 'react';
import SearchBar from '../components/SearchBar';
import MovieCard from '../components/MovieCard';
import Pagination from '../components/Pagination';
import { searchMovies } from '../services/api';

const SearchPage = ({ favorites, onToggleFavorite }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalResults, setTotalResults] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('');

  const handleSearch = async (term, type = '') => {
    if (!term.trim()) return;

    setLoading(true);
    setError(null);
    setSearchTerm(term);
    setSelectedType(type);
    setCurrentPage(1);

    try {
      const result = await searchMovies(term, type, 1);
      
      if (result.success) {
        setMovies(result.data);
        setTotalResults(result.totalResults);
        setTotalPages(Math.ceil(result.totalResults / 10)); // OMDB returns 10 results per page
      } else {
        setError(result.error);
        setMovies([]);
        setTotalResults(0);
        setTotalPages(0);
      }
    } catch (err) {
      setError('Failed to search movies');
      setMovies([]);
      setTotalResults(0);
      setTotalPages(0);
    } finally {
      setLoading(false);
    }
  };

  const handleTypeFilter = async (type) => {
    if (!searchTerm.trim()) return;

    setLoading(true);
    setError(null);
    setSelectedType(type);
    setCurrentPage(1);

    try {
      const result = await searchMovies(searchTerm, type, 1);
      
      if (result.success) {
        setMovies(result.data);
        setTotalResults(result.totalResults);
        setTotalPages(Math.ceil(result.totalResults / 10));
      } else {
        setError(result.error);
        setMovies([]);
        setTotalResults(0);
        setTotalPages(0);
      }
    } catch (err) {
      setError('Failed to filter movies');
      setMovies([]);
      setTotalResults(0);
      setTotalPages(0);
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = async (page) => {
    if (!searchTerm.trim()) return;

    setLoading(true);
    setError(null);
    setCurrentPage(page);

    try {
      const result = await searchMovies(searchTerm, selectedType, page);
      
      if (result.success) {
        setMovies(result.data);
        setTotalResults(result.totalResults);
        setTotalPages(Math.ceil(result.totalResults / 10));
        // Scroll to top of results
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setError(result.error);
        setMovies([]);
        setTotalResults(0);
        setTotalPages(0);
      }
    } catch (err) {
      setError('Failed to load page');
      setMovies([]);
      setTotalResults(0);
      setTotalPages(0);
    } finally {
      setLoading(false);
    }
  };

  const isFavorite = (movie) => {
    return favorites.some(fav => fav.imdbID === movie.imdbID);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Search Movies</h1>
        <p className="text-gray-600">Discover your favorite movies and TV shows</p>
      </div>

      <SearchBar 
        onSearch={handleSearch} 
        onTypeFilter={handleTypeFilter}
        isLoading={loading}
      />

      {/* Results Section */}
      {loading && (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      )}

      {error && !loading && (
        <div className="text-center py-12">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-red-800 mb-2">Error</h3>
            <p className="text-red-600">{error}</p>
          </div>
        </div>
      )}

      {movies.length > 0 && !loading && (
        <>
          {/* Results Summary */}
          <div className="mb-6">
            <p className="text-gray-600">
              Found {totalResults} result{totalResults !== 1 ? 's' : ''}
              {searchTerm && ` for "${searchTerm}"`}
              {selectedType && ` in ${selectedType}`}
            </p>
          </div>

          {/* Movies Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mb-8">
            {movies.map((movie) => (
              <MovieCard
                key={movie.imdbID}
                movie={movie}
                onToggleFavorite={onToggleFavorite}
                isFavorite={isFavorite(movie)}
              />
            ))}
          </div>

          {/* Pagination */}
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            isLoading={loading}
          />
        </>
      )}

      {!loading && !error && movies.length === 0 && searchTerm && (
        <div className="text-center py-12">
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">No Results Found</h3>
            <p className="text-gray-600">
              No movies found for "{searchTerm}"
              {selectedType && ` in ${selectedType}`}
            </p>
            <p className="text-gray-500 text-sm mt-2">
              Try adjusting your search terms or filters
            </p>
          </div>
        </div>
      )}

      {!loading && !error && movies.length === 0 && !searchTerm && (
        <div className="text-center py-12">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-800 mb-2">Welcome to Movie Search</h3>
            <p className="text-blue-600">
              Enter a movie title or keywords above to start searching
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchPage; 