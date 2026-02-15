// Frontend Configuration
const config = {
  // API
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  API_TIMEOUT: 10000,

  // Search
  SEARCH_DEBOUNCE_DELAY: 300,
  MIN_SEARCH_LENGTH: 1,

  // UI
  MESSAGE_AUTO_DISMISS_TIME: 5000,
  ITEMS_PER_PAGE: 20,

  // Pagination
  GRID_COLUMNS: {
    DESKTOP: 5,
    TABLET: 3,
    MOBILE: 2,
  },
};

export default config;
