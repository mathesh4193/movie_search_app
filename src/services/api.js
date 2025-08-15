import axios from 'axios';

// OMDB API base URL and API key
const API_BASE_URL = 'https://www.omdbapi.com/';
const API_KEY = process.env.REACT_APP_OMDB_API_KEY || '4b54d3ab'; // Replace with your actual API key

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

/**
 * Search for movies by title
 * @param {string} searchTerm - The search term
 * @param {string} type - The type filter (movie, series, episode)
 * @param {number} page - The page number for pagination
 * @returns {Promise} - Promise with search results
 */
export const searchMovies = async (searchTerm, type = '', page = 1) => {
  try {
    const params = {
      apikey: API_KEY,
      s: searchTerm,
      page: page,
    };

    // Add type filter if specified
    if (type) {
      params.type = type;
    }

    const response = await api.get('', { params });
    
    if (response.data.Response === 'True') {
      return {
        success: true,
        data: response.data.Search,
        totalResults: parseInt(response.data.totalResults),
        currentPage: page,
      };
    } else {
      return {
        success: false,
        error: response.data.Error || 'No movies found',
      };
    }
  } catch (error) {
    console.error('Error searching movies:', error);
    return {
      success: false,
      error: 'Failed to fetch movies. Please try again.',
    };
  }
};

/**
 * Get detailed information about a specific movie
 * @param {string} imdbID - The IMDb ID of the movie
 * @returns {Promise} - Promise with movie details
 */
export const getMovieDetails = async (imdbID) => {
  try {
    const params = {
      apikey: API_KEY,
      i: imdbID,
      plot: 'full', // Get full plot instead of short
    };

    const response = await api.get('', { params });
    
    if (response.data.Response === 'True') {
      return {
        success: true,
        data: response.data,
      };
    } else {
      return {
        success: false,
        error: response.data.Error || 'Movie not found',
      };
    }
  } catch (error) {
    console.error('Error fetching movie details:', error);
    return {
      success: false,
      error: 'Failed to fetch movie details. Please try again.',
    };
  }
};

/**
 * Get movies by type (movie, series, episode)
 * @param {string} type - The type to filter by
 * @param {number} page - The page number for pagination
 * @returns {Promise} - Promise with filtered results
 */
export const getMoviesByType = async (type, page = 1) => {
  try {
    const params = {
      apikey: API_KEY,
      s: 'a', // Search for movies starting with 'a' to get a broad result
      type: type,
      page: page,
    };

    const response = await api.get('', { params });
    
    if (response.data.Response === 'True') {
      return {
        success: true,
        data: response.data.Search,
        totalResults: parseInt(response.data.totalResults),
        currentPage: page,
      };
    } else {
      return {
        success: false,
        error: response.data.Error || 'No movies found',
      };
    }
  } catch (error) {
    console.error('Error fetching movies by type:', error);
    return {
      success: false,
      error: 'Failed to fetch movies. Please try again.',
    };
  }
};

export default api; 