import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import SearchPage from './pages/SearchPage';
import MovieDetails from './components/MovieDetails';
import FavoritesPage from './pages/FavoritesPage';

function App() {
  const [favorites, setFavorites] = useState([]);

  // Load favorites from localStorage on component mount
  useEffect(() => {
    const savedFavorites = localStorage.getItem('movieFavorites');
    if (savedFavorites) {
      try {
        setFavorites(JSON.parse(savedFavorites));
      } catch (error) {
        console.error('Error loading favorites from localStorage:', error);
        setFavorites([]);
      }
    }
  }, []);

  // Save favorites to localStorage whenever favorites change
  useEffect(() => {
    localStorage.setItem('movieFavorites', JSON.stringify(favorites));
  }, [favorites]);

  const handleToggleFavorite = (movie) => {
    setFavorites(prevFavorites => {
      const isAlreadyFavorite = prevFavorites.some(fav => fav.imdbID === movie.imdbID);
      
      if (isAlreadyFavorite) {
        // Remove from favorites
        return prevFavorites.filter(fav => fav.imdbID !== movie.imdbID);
      } else {
        // Add to favorites
        return [...prevFavorites, movie];
      }
    });
  };

  const isFavorite = (movie) => {
    return favorites.some(fav => fav.imdbID === movie.imdbID);
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main>
          <Routes>
            <Route 
              path="/" 
              element={
                <SearchPage 
                  favorites={favorites}
                  onToggleFavorite={handleToggleFavorite}
                />
              } 
            />
            <Route 
              path="/movie/:imdbID" 
              element={
                <MovieDetails 
                  onToggleFavorite={handleToggleFavorite}
                  isFavorite={isFavorite}
                />
              } 
            />
            <Route 
              path="/favorites" 
              element={
                <FavoritesPage 
                  favorites={favorites}
                  onToggleFavorite={handleToggleFavorite}
                />
              } 
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App; 