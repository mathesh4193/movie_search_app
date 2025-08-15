import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const location = useLocation();

  return (
    <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              <span className="text-blue-600 font-bold text-lg">M</span>
            </div>
            <h1 className="text-2xl font-bold">Movie Search</h1>
          </Link>
          
          <nav className="flex items-center space-x-6">
            <Link 
              to="/" 
              className={`hover:text-blue-200 transition-colors ${
                location.pathname === '/' ? 'text-blue-200 font-semibold' : ''
              }`}
            >
              Search
            </Link>
            <Link 
              to="/favorites" 
              className={`hover:text-blue-200 transition-colors ${
                location.pathname === '/favorites' ? 'text-blue-200 font-semibold' : ''
              }`}
            >
              Favorites
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header; 