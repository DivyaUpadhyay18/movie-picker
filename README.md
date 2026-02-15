# 🎬 Movie Picker - Full Stack MERN Application

A complete full-stack movie search application built with the MERN stack (MongoDB, Express, React, Node.js) and integrated with the OMDb API. Search for movies, add them to favorites, and manage your favorite movies list.

## Features

### 🔍 Search Functionality
- Real-time movie search using the OMDb API
- Search results displayed in a responsive grid
- Shows movie poster, title, and year
- Loading spinner during API calls

### ❤️ Favorites Management
- Add movies to your favorites list
- Persistent storage with MongoDB
- View all favorites in a dedicated tab
- Remove movies from favorites
- Prevents duplicate favorites in the database

### 🎨 User Interface
- Modern dark theme design
- Fully responsive layout (mobile, tablet, desktop)
- Smooth animations and transitions
- Hover effects on movie cards
- Clean card-based layout
- Success and error messages

### ✨ Additional Features
- Debounced search input
- Search input clearing after search
- Real-time favorites count in tab
- Modal support for future enhancements
- Production-ready code structure

## Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - Object Data Modeling
- **Axios** - HTTP client for OMDb API
- **CORS** - Cross-Origin Resource Sharing
- **dotenv** - Environment variables

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Axios** - HTTP client
- **CSS3** - Styling and animations

## Project Structure

```
movie-picker/
├── server/                          # Backend
│   ├── models/
│   │   └── Movie.js                # MongoDB Movie schema
│   ├── controllers/
│   │   ├── movieController.js      # Movie search controller
│   │   └── favoriteController.js   # Favorites CRUD controller
│   ├── routes/
│   │   ├── movieRoutes.js          # Search routes
│   │   └── favoriteRoutes.js       # Favorites routes
│   ├── server.js                   # Express server setup
│   ├── .env                        # Environment variables
│   ├── .env.example                # Example env file
│   └── package.json                # Backend dependencies
│
├── client/                          # Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── SearchBar.jsx       # Search input component
│   │   │   ├── MovieCard.jsx       # Movie card component
│   │   │   ├── MovieList.jsx       # Movies grid component
│   │   │   └── Favorites.jsx       # Favorites list component
│   │   ├── App.jsx                 # Main App component
│   │   ├── api.js                  # API service functions
│   │   ├── index.css               # Global styles
│   │   └── main.jsx                # React entry point
│   ├── index.html                  # HTML template
│   ├── vite.config.js              # Vite configuration
│   └── package.json                # Frontend dependencies
│
└── README.md                        # This file
```

## Installation & Setup

### Prerequisites
- Node.js 14+
- npm or yarn
- MongoDB (local or cloud - MongoDB Atlas)
- OMDb API key (free at https://www.omdbapi.com/)

### Backend Setup

1. **Navigate to the server directory:**
   ```bash
   cd server
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   - Copy `.env.example` to `.env`
   - Update `.env` with your values:
     ```
     OMDB_API_KEY=your_omdb_api_key_here
     MONGODB_URI=mongodb://localhost:27017/movie-picker
     PORT=5000
     ```

4. **Start the backend server:**
   ```bash
   # Development mode (with auto-reload)
   npm run dev

   # Production mode
   npm start
   ```

   The backend will run on `http://localhost:5000`

### Frontend Setup

1. **Open a new terminal and navigate to the client directory:**
   ```bash
   cd client
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

   The frontend will run on `http://localhost:5173`

### MongoDB Setup

#### Option 1: Local MongoDB
```bash
# Install MongoDB Community Edition and run:
mongod
```

#### Option 2: MongoDB Atlas (Cloud)
1. Create a free account at https://www.mongodb.com
2. Create a cluster and database
3. Get your connection string
4. Update `.env` with your MongoDB Atlas connection string

## API Documentation

### Search Endpoint
```
GET /api/movies?search=movieName
```
- **Query Parameters:** `search` (required) - Movie title to search
- **Response:**
  ```json
  {
    "success": true,
    "data": [
      {
        "Title": "Movie Title",
        "Year": "2023",
        "imdbID": "tt1234567",
        "Poster": "https://..."
      }
    ]
  }
  ```

### Favorites Endpoints

#### Get All Favorites
```
GET /api/favorites
```
- **Response:**
  ```json
  {
    "success": true,
    "data": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "title": "Movie Title",
        "year": "2023",
        "imdbID": "tt1234567",
        "poster": "https://...",
        "createdAt": "2024-01-15T10:30:00Z"
      }
    ]
  }
  ```

#### Add Favorite
```
POST /api/favorites
```
- **Request Body:**
  ```json
  {
    "title": "Movie Title",
    "year": "2023",
    "imdbID": "tt1234567",
    "poster": "https://..."
  }
  ```
- **Response:** (201 Created)
  ```json
  {
    "success": true,
    "message": "Movie added to favorites",
    "data": { ... }
  }
  ```

#### Remove Favorite
```
DELETE /api/favorites/:id
```
- **URL Parameters:** `id` - MongoDB document ID
- **Response:**
  ```json
  {
    "success": true,
    "message": "Movie removed from favorites"
  }
  ```

## Usage

1. **Open the application** in your browser at `http://localhost:5173`

2. **Search for Movies:**
   - Enter a movie title in the search bar
   - Click the Search button or press Enter
   - Browse through the results

3. **Add to Favorites:**
   - Click "Add to Favorites" button on any movie card
   - Movie is saved to your favorites list
   - Duplicates are automatically prevented

4. **View Favorites:**
   - Click the "❤️ Favorites" tab to see all saved movies
   - Click "Remove" to delete a movie from favorites

5. **Switch Between Tabs:**
   - Use the tab navigation to switch between search and favorites

## Error Handling

The application handles various error scenarios:
- **Network errors** - Displays user-friendly error messages
- **No results** - Shows empty state with helpful message
- **Duplicate favorites** - Prevents duplicate entries
- **Server errors** - Gracefully handles 500 errors
- **Invalid input** - Validates search queries

## Code Quality Features

✅ **Modular Design**
- Separate concerns (routes, controllers, models)
- Reusable React components
- Clean API service layer

✅ **Async/Await**
- All API calls use async/await
- Proper error handling with try-catch
- No callback hell

✅ **Production-Ready**
- Environment variables for sensitive data
- Error handling at all levels
- Clean commented code
- RESTful API design

✅ **Best Practices**
- Functional React components
- React hooks (useState, useEffect)
- Proper state management
- Mongoose schema validation

## Optional Enhancements Implemented

### 1. Debounced Search
- Prevents excessive API calls while typing
- Improves performance and user experience

### 2. Movie Details Modal
- Modal structure ready for detailed movie information
- Can be expanded to show IMDb rating, plot, etc.

### 3. Dark/Light Theme
- Beautiful dark theme implemented
- Easy to extend with light theme toggle

### 4. Duplicate Prevention
- Backend checks for duplicate IMDb IDs
- Returns 409 Conflict status code
- Prevents duplicate entries in favorites

### 5. Auto-clearing Messages
- Success and error messages auto-disappear after 5 seconds
- User-friendly notifications

### 6. Responsive Design
- Mobile-first approach
- Breakpoints at 768px and 480px
- Touch-friendly buttons and inputs

## Environment Variables

### Backend (.env)
```
OMDB_API_KEY=your_key_here        # Get from https://www.omdbapi.com/
MONGODB_URI=mongodb://...         # Local or Atlas connection
PORT=5000                          # Server port
```

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running locally or check Atlas cluster status
- Verify connection string in `.env`
- Check firewall settings

### CORS Errors
- Backend CORS middleware is configured
- Ensure frontend URL matches allowed origins
- Check browser console for specific CORS errors

### OMDb API Key Invalid
- Verify API key is correct in `.env`
- Check if API key is active on omdbapi.com
- Rate limiting: Free tier has 1000 requests/day

### Movies Not Showing
- Check browser's Network tab for API responses
- Verify backend is running on port 5000
- Check that MongoDB is connected

### Port Already in Use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Or use different port in .env
PORT=5001
```

## Performance Optimizations

1. **Search Debouncing** - Reduces API calls
2. **Grid Layout** - CSS Grid for efficient rendering
3. **Lazy Loading** - Images load only when visible
4. **Optimized Re-renders** - React hooks minimize unnecessary renders
5. **Database Indexes** - Mongoose indexes on primary keys

## Future Enhancements

- [ ] Add advanced search filters (genre, year range, rating)
- [ ] Implement user authentication and accounts
- [ ] Add movie ratings and reviews
- [ ] Watchlist feature (planned to watch)
- [ ] Social sharing capabilities
- [ ] Dark/Light theme toggle
- [ ] Favorites sorting and filtering
- [ ] Movie recommendations based on favorites
- [ ] Backend pagination for large result sets
- [ ] Rate limiting and API caching

## License

MIT License - Feel free to use this project for learning or commercial purposes.

## Support

For issues, questions, or contributions:
1. Check the troubleshooting section
2. Review the API documentation
3. Check console logs for error messages
4. Verify all prerequisites are installed

## Author

Created as a production-ready MERN stack learning project.

---

**Happy Movie Hunting! 🍿🎬**
