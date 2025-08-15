# Movie Search App

A full-featured movie search application built with React that integrates with the OMDB API. Users can search for movies, view detailed information, and manage a list of favorites.

## Features

- **Movie Search**: Search for movies by title or keywords
- **Type Filtering**: Filter results by movie type (movie, series, episode) using API endpoints
- **Pagination**: Navigate through large sets of search results
- **Detailed Movie View**: View comprehensive movie information including:
  - Movie poster, title, and release year
  - Genre, plot summary, and cast information
  - Ratings from various sources
  - Director, writer, language, country, awards, and box office data
  - Direct link to IMDb page
- **Favorites Management**: Add/remove movies to/from favorites
- **Responsive Design**: Modern, mobile-friendly UI built with Tailwind CSS
- **Error Handling**: User-friendly error messages and loading states
- **Local Storage**: Favorites are persisted in browser localStorage

## Tech Stack

- **React.js**: Frontend framework
- **React Router**: Client-side routing
- **Axios**: HTTP client for API requests
- **Tailwind CSS**: Utility-first CSS framework
- **OMDB API**: Movie database API

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager
- OMDB API key (get one at [omdbapi.com](https://www.omdbapi.com/))