# 🏗️ Architecture & Design Documentation

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        User Browser                          │
└────────────────────────┬────────────────────────────────────┘
                         │ HTTP/HTTPS
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                 React Frontend (Vite)                       │
├─────────────────────────────────────────────────────────────┤
│  • SearchBar Component     • Favorites Component            │
│  • MovieCard Component     • MovieList Component            │
│  • MovieModal Component    • State Management               │
│  • API Service Layer       • Dark Theme UI                  │
└────────────────────────┬────────────────────────────────────┘
                         │ REST API (Axios)
                         ▼
        ┌────────────────────────────────┐
        │   CORS Middleware              │
        │   Request/Response Handler     │
        └────────────┬───────────────────┘
                     ▼
┌─────────────────────────────────────────────────────────────┐
│           Express.js Backend (Node.js)                      │
├─────────────────────────────────────────────────────────────┤
│  Routes:                                                    │
│  ├── GET /api/movies?search=query                          │
│  ├── POST /api/favorites                                   │
│  ├── GET /api/favorites                                    │
│  └── DELETE /api/favorites/:id                             │
│                                                             │
│  Controllers:                                              │
│  ├── movieController (search logic)                        │
│  └── favoriteController (CRUD operations)                  │
│                                                             │
│  Middleware:                                               │
│  ├── Error handling                                        │
│  ├── Async wrapper                                         │
│  └── CORS configuration                                    │
└────────────────────────┬────────────────────────────────────┘
           │ (OMDb API)  │ (MongoDB)           │ (Axios)
           ▼             ▼                     ▼
    ┌────────────┐  ┌──────────────┐   ┌─────────────┐
    │  OMDb API  │  │   MongoDB    │   │  Mongoose   │
    │  (Search)  │  │  (Favorites) │   │ (Schema)    │
    └────────────┘  └──────────────┘   └─────────────┘
```

## Component Hierarchy

```
App
├── Header
│   └── Title & Description
├── Tabs Navigation
│   ├── Search Tab
│   └── Favorites Tab
├── Messages Container
│   ├── Error Message
│   └── Success Message
└── Content
    ├── Search Tab Content
    │   ├── SearchBar
    │   │   ├── Input Field
    │   │   └── Submit Button
    │   ├── MovieList (Grid)
    │   │   └── MovieCard (Multiple)
    │   │       ├── Poster Image
    │   │       ├── Movie Info
    │   │       ├── Title
    │   │       ├── Year
    │   │       └── Action Buttons
    │   └── LoadingSpinner
    └── Favorites Tab Content
        ├── Favorites (Grid)
        │   └── MovieCard (Multiple)
        │       └── [Same as above]
        └── Empty State Message
```

## Data Flow

### Search Flow
```
User Types & Clicks Search
    ↓
SearchBar → onSearch() handler
    ↓
App Component calls searchMovies(query)
    ↓
API Service (api.js) makes HTTP request
    ↓
axios GET /api/movies?search=query
    ↓
Backend: movieRoutes → movieController
    ↓
movieController.searchMovies()
    ↓
axios.get(OMDb API)
    ↓
Response: Array of movies
    ↓
Backend returns data
    ↓
Frontend updates state: setMovies(data)
    ↓
MovieList re-renders with new movies
    ↓
User sees search results
```

### Add to Favorites Flow
```
User Clicks "Add to Favorites"
    ↓
MovieCard → onToggleFavorite()
    ↓
App Component calls addFavorite(movie)
    ↓
API Service makes HTTP request
    ↓
axios POST /api/favorites
    ↓
Backend: favoriteRoutes → favoriteController
    ↓
favoriteController.addFavorite()
    ↓
Check for duplicates (findOne by imdbID)
    ↓
Create new Movie document
    ↓
Save to MongoDB: movie.save()
    ↓
Response: Created movie document
    ↓
Frontend updates favorites state
    ↓
Success message displayed
    ↓
MovieCard updates to show "Remove" button
```

## Database Schema

### Movie Collection
```javascript
{
  _id: ObjectId,
  title: String (required),
  year: String (required),
  imdbID: String (required, unique),
  poster: String (with default),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

## API Endpoints Reference

### Search Movies
```
GET /api/movies?search=movieName

Request:
  Query: { search: "The Matrix" }

Response:
  {
    success: true,
    data: [
      {
        Title: "The Matrix",
        Year: "1999",
        imdbID: "tt0133093",
        Poster: "https://..."
      },
      ...
    ]
  }

Errors:
  400: Missing search query
  404: No movies found
  500: Server error
```

### Get All Favorites
```
GET /api/favorites

Request: None

Response:
  {
    success: true,
    data: [
      {
        _id: "507f1f77bcf86cd799439011",
        title: "The Matrix",
        year: "1999",
        imdbID: "tt0133093",
        poster: "https://...",
        createdAt: "2024-01-15T10:30:00Z"
      },
      ...
    ]
  }

Errors:
  500: Database error
```

### Add Favorite
```
POST /api/favorites

Request Body:
  {
    title: "The Matrix",
    year: "1999",
    imdbID: "tt0133093",
    poster: "https://..."
  }

Response: (201 Created)
  {
    success: true,
    message: "Movie added to favorites",
    data: {
      _id: "507f1f77bcf86cd799439011",
      title: "The Matrix",
      ...
    }
  }

Errors:
  400: Missing required fields
  409: Movie already in favorites
  500: Database error
```

### Remove Favorite
```
DELETE /api/favorites/:id

Request:
  URL: /api/favorites/507f1f77bcf86cd799439011

Response:
  {
    success: true,
    message: "Movie removed from favorites"
  }

Errors:
  400: Missing ID
  404: Movie not found
  500: Database error
```

## State Management

### App Component State
```javascript
{
  movies: [],              // Search results from OMDb API
  favorites: [],           // Saved favorites from MongoDB
  isLoading: boolean,      // Search in progress
  error: string,           // Error message
  success: string,         // Success message
  activeTab: 'search',     // Current tab: 'search' or 'favorites'
  hasSearched: boolean     // Has user searched yet
}
```

## Technologies & Versions

### Backend
- Node.js 14+
- Express 4.18.2
- MongoDB 4.0+
- Mongoose 7.0+
- Axios 1.3+
- CORS 2.8.5
- dotenv 16.0+

### Frontend
- React 18.2+
- Vite 4.1+
- Axios 1.3+
- CSS3 (no libraries)

## Performance Considerations

### Frontend
1. **Lazy Loading:** Images load on scroll
2. **CSS Grid:** Efficient layout rendering
3. **Debounced Search:** Reduces unnecessary API calls
4. **Memoization:** Prevents unnecessary re-renders
5. **Production Build:** Minified and optimized

### Backend
1. **MongoDB Indexing:** Indexes on frequently queried fields
2. **Connection Pooling:** Efficient database connections
3. **Error Handling:** Prevents crashes
4. **Async/Await:** Non-blocking operations
5. **CORS:** Only allows trusted origins

### Database
1. **Unique Index:** Prevents duplicate favorites
2. **Compound Indexes:** For faster queries
3. **TTL Indexes:** Optional for session cleanup

## Security Measures

1. **Environment Variables:** Sensitive data not in code
2. **CORS:** Controls cross-origin requests
3. **Input Validation:** All endpoints validate input
4. **Error Messages:** Don't expose sensitive info
5. **MongoDB Injection:** Mongoose prevents injection attacks
6. **HTTPS:** Secure data transmission (production)
7. **Rate Limiting:** Can be added for production

## Scalability Improvements

### Short Term
- Add pagination for search results
- Implement caching mechanism
- Add request rate limiting
- Database query optimization

### Medium Term
- Implement authentication system
- Add user-specific favorites
- Deploy to microservices
- Implement API versioning

### Long Term
- Add recommendation engine
- Implement full-text search
- Sharding for large datasets
- Multi-region deployment

## Error Handling Strategy

### Frontend
1. Try-catch blocks for API calls
2. User-friendly error messages
3. Fallback UI states
4. Console logging for debugging

### Backend
1. Centralized error handler
2. Proper HTTP status codes
3. Validation errors (400)
4. Not found errors (404)
5. Server errors (500)

## Testing Strategy (Future)

```
Frontend Tests:
- Unit tests: Components, utilities
- Integration tests: API calls
- E2E tests: User workflows

Backend Tests:
- Unit tests: Controllers, models
- Integration tests: API endpoints
- Database tests: Schema validation
```

## Deployment Architecture

```
Development:
  Frontend: http://localhost:5173
  Backend: http://localhost:5000

Production:
  Frontend: https://your-domain.com (Netlify/Vercel)
  Backend: https://api.your-domain.com (Heroku/Railway)
  Database: MongoDB Atlas (Cloud)
```

---

**This architecture is designed for scalability, maintainability, and production-readiness.**
