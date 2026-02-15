// Backend Configuration File
const config = {
  // Server
  PORT: process.env.PORT || 5000,
  NODE_ENV: process.env.NODE_ENV || 'development',

  // Database
  MONGODB_URI: process.env.MONGODB_URI || 'mongodb://localhost:27017/movie-picker',

  // External API
  OMDB_API_KEY: process.env.OMDB_API_KEY,
  OMDB_API_URL: 'https://www.omdbapi.com/',

  // CORS
  CORS_ORIGIN: process.env.CORS_ORIGIN || 'http://localhost:5173',

  // API Limits
  MAX_SEARCH_RESULTS: 10,
  REQUEST_TIMEOUT: 10000,

  // Error Messages
  ERRORS: {
    MISSING_SEARCH_QUERY: 'Search query is required',
    NO_MOVIES_FOUND: 'No movies found',
    INVALID_API_KEY: 'Invalid OMDb API key',
    DATABASE_ERROR: 'Database error occurred',
    SERVER_ERROR: 'Internal server error',
  },
};

// Validate required environment variables
const validateConfig = () => {
  if (!config.OMDB_API_KEY) {
    console.error('❌ Error: OMDB_API_KEY is not set in environment variables');
    process.exit(1);
  }
};

module.exports = { config, validateConfig };
