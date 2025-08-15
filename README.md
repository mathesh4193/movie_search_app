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

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd movie_search_app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure the API key:
   - Open `src/services/api.js`
   - Replace `'YOUR_API_KEY'` with your actual OMDB API key

4. Start the development server:
   ```bash
   npm start
   ```

5. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.js       # Navigation header
│   ├── SearchBar.js    # Search input and type filter
│   ├── MovieCard.js    # Individual movie card
│   ├── MovieDetails.js # Detailed movie view
│   └── Pagination.js   # Page navigation
├── pages/              # Page components
│   ├── SearchPage.js   # Main search page
│   └── FavoritesPage.js # Favorites management page
├── services/           # API and utility functions
│   └── api.js         # OMDB API integration
├── App.js             # Main application component
├── index.js           # Application entry point
└── index.css          # Global styles and Tailwind imports
```

## API Integration

The application uses the OMDB API with the following endpoints:

- **Search**: `https://www.omdbapi.com/?apikey=YOUR_API_KEY&s=SEARCH_TERM&type=TYPE&page=PAGE`
- **Movie Details**: `https://www.omdbapi.com/?apikey=YOUR_API_KEY&i=IMDB_ID&plot=full`

### Key Features of API Integration:

- **Type Filtering**: Uses the API's `type` parameter instead of client-side filtering
- **Pagination**: Handles large result sets with server-side pagination
- **Error Handling**: Graceful handling of API errors and edge cases
- **Rate Limiting**: Built-in timeout and error recovery

## Usage

1. **Search Movies**: Enter a movie title or keywords in the search bar
2. **Filter Results**: Use the type dropdown to filter by movie, series, or episode
3. **View Details**: Click on any movie card to see detailed information
4. **Add to Favorites**: Click the heart icon on any movie to add/remove from favorites
5. **Manage Favorites**: Navigate to the Favorites page to view your saved movies
6. **Navigate Pages**: Use pagination controls to browse through search results

## Deployment

### Netlify Deployment

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy to Netlify:
   - Connect your GitHub repository to Netlify
   - Set build command: `npm run build`
   - Set publish directory: `build`
   - Deploy

### Environment Variables

For production deployment, consider using environment variables for the API key:

1. Create a `.env` file:
   ```
   REACT_APP_OMDB_API_KEY=your_api_key_here
   ```

2. Update `src/services/api.js`:
   ```javascript
   const API_KEY = process.env.REACT_APP_OMDB_API_KEY || 'YOUR_API_KEY';
   ```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the ISC License.

## Acknowledgments

- [OMDB API](https://www.omdbapi.com/) for providing the movie database
- [Tailwind CSS](https://tailwindcss.com/) for the styling framework
- [React](https://reactjs.org/) for the frontend framework 