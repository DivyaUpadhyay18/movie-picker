# 🧪 Testing Guide & API Examples

## Testing the Application

### Manual Testing Checklist

#### Search Functionality
- [ ] Search for valid movie: "The Matrix"
- [ ] Search for partial name: "Avatar"
- [ ] Search returns 10 results max
- [ ] No result message appears for invalid search
- [ ] Loading spinner shows while searching
- [ ] Search button is disabled while loading

#### Favorites Management
- [ ] Add movie to favorites
- [ ] Success message appears
- [ ] Movie appears in Favorites tab
- [ ] "Add to Favorites" changes to "Remove"
- [ ] Remove movie from favorites
- [ ] Movie disappears from Favorites tab
- [ ] Favorites count updates in tab

#### UI/UX
- [ ] Responsive on mobile (320px)
- [ ] Responsive on tablet (768px)
- [ ] Responsive on desktop (1200px)
- [ ] Dark theme displays correctly
- [ ] Hover effects work on cards
- [ ] Messages auto-dismiss after 5 seconds
- [ ] Tab switching works smoothly

#### Error Handling
- [ ] Error shows for empty search
- [ ] Error shows for network failure
- [ ] Error shows for duplicate favorites
- [ ] Page doesn't crash on errors

---

## API Example Requests & Responses

### 1. Search Movies

**Request:**
```bash
curl -X GET "http://localhost:5000/api/movies?search=The%20Matrix"
```

**Response (Success):**
```json
{
  "success": true,
  "data": [
    {
      "Title": "The Matrix",
      "Year": "1999",
      "imdbID": "tt0133093",
      "Type": "movie",
      "Poster": "https://m.media-amazon.com/..."
    },
    {
      "Title": "The Matrix Reloaded",
      "Year": "2003",
      "imdbID": "tt0234215",
      "Type": "movie",
      "Poster": "https://m.media-amazon.com/..."
    },
    {
      "Title": "The Matrix Revolutions",
      "Year": "2003",
      "imdbID": "tt0234215",
      "Type": "movie",
      "Poster": "https://m.media-amazon.com/..."
    }
  ]
}
```

**Response (No Results):**
```json
{
  "error": "Movie not found!"
}
```

**Response (Missing Query):**
```json
{
  "error": "Search query is required"
}
```

---

### 2. Get All Favorites

**Request:**
```bash
curl -X GET "http://localhost:5000/api/favorites"
```

**Response (With Favorites):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "65a2f3c9b1234567890abcde",
      "title": "The Matrix",
      "year": "1999",
      "imdbID": "tt0133093",
      "poster": "https://m.media-amazon.com/...",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z",
      "__v": 0
    },
    {
      "_id": "65a2f3cab1234567890abcdf",
      "title": "Inception",
      "year": "2010",
      "imdbID": "tt1375666",
      "poster": "https://m.media-amazon.com/...",
      "createdAt": "2024-01-15T11:15:00.000Z",
      "updatedAt": "2024-01-15T11:15:00.000Z",
      "__v": 0
    }
  ]
}
```

**Response (Empty Favorites):**
```json
{
  "success": true,
  "data": []
}
```

---

### 3. Add to Favorites

**Request:**
```bash
curl -X POST "http://localhost:5000/api/favorites" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "The Matrix",
    "year": "1999",
    "imdbID": "tt0133093",
    "poster": "https://m.media-amazon.com/..."
  }'
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Movie added to favorites",
  "data": {
    "_id": "65a2f3c9b1234567890abcde",
    "title": "The Matrix",
    "year": "1999",
    "imdbID": "tt0133093",
    "poster": "https://m.media-amazon.com/...",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z",
    "__v": 0
  }
}
```

**Response (Duplicate):**
```json
{
  "error": "Movie already in favorites"
}
```

**Response (Missing Required Fields):**
```json
{
  "error": "Title and IMDb ID are required"
}
```

---

### 4. Remove from Favorites

**Request:**
```bash
curl -X DELETE "http://localhost:5000/api/favorites/65a2f3c9b1234567890abcde"
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Movie removed from favorites"
}
```

**Response (Not Found):**
```json
{
  "error": "Movie not found"
}
```

---

## Test Scenarios

### Scenario 1: Complete User Journey

```
1. User opens application
   - Sees search interface
   - Sees tab bar with 0 Favorites

2. User searches for "Inception"
   - Loading spinner appears
   - Results display in grid
   - 5-8 movies shown

3. User clicks "Add to Favorites" on first result
   - Success message appears
   - Button changes to "Remove"
   - Favorites count increases to 1

4. User searches for "Avatar"
   - Results display for Avatar movies

5. User adds first result to favorites
   - Success message appears
   - Favorites count increases to 2

6. User clicks "Favorites" tab
   - Both movies displayed
   - Shows "Inception" and "Avatar"

7. User removes one movie
   - Success message appears
   - Favorites count decreases to 1
   - Movie disappears from list

8. User searches again
   - Previous search cleared
   - New search results shown
```

### Scenario 2: Error Handling

```
1. User searches without text
   - Error message: "Search query is required"

2. User searches for nonsense: "xyzabc123"
   - Error message: "No movies found"

3. User adds same movie twice
   - First add succeeds
   - Second add fails with: "Movie already in favorites"

4. Simulate network error
   - Error message appears
   - Graceful fallback UI shown
```

### Scenario 3: Responsive Design

```
Mobile (320px):
- Search bar spans full width
- Single column movie grid
- Touch-friendly buttons

Tablet (768px):
- Search bar with button side-by-side
- 2-3 column grid
- Comfortable padding

Desktop (1200px):
- Search container centered
- 4-5 column grid
- Optimal spacing
```

---

## Browser DevTools Testing

### Console Testing

```javascript
// Test API calls directly in console
const testSearch = async () => {
  const response = await fetch('http://localhost:5000/api/movies?search=inception');
  const data = await response.json();
  console.log(data);
};
testSearch();

// Test favorites endpoint
const testFavorites = async () => {
  const response = await fetch('http://localhost:5000/api/favorites');
  const data = await response.json();
  console.log(data);
};
testFavorites();
```

### Network Tab Testing

1. Open DevTools → Network tab
2. Perform search
3. Verify:
   - Request to `/api/movies?search=...`
   - Status 200
   - Response shows movie data
   - Response time < 2 seconds

### Performance Testing

1. Open DevTools → Performance tab
2. Record user interactions
3. Check:
   - Frame rate > 60 FPS
   - No long tasks
   - Paint time < 100ms

---

## Load Testing

### Using Apache Bench

```bash
# Test 100 requests with 10 concurrent
ab -n 100 -c 10 http://localhost:5000/api/movies?search=matrix

# Expected:
# Requests per second: > 50
# Failed requests: 0
```

### Using Artillery

```bash
npm install -g artillery

artillery quick --count 10 --num 1000 http://localhost:5000/api/health
```

---

## Unit Test Examples (Using Jest/Vitest)

### Backend Controller Test

```javascript
describe('Movie Search Controller', () => {
  test('should return movies for valid search query', async () => {
    const req = { query: { search: 'Matrix' } };
    const res = {
      json: jest.fn(),
      status: jest.fn().mockReturnThis()
    };

    await searchMovies(req, res);

    expect(res.json).toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(200);
  });

  test('should return error for missing search query', async () => {
    const req = { query: {} };
    const res = {
      json: jest.fn(),
      status: jest.fn().mockReturnThis()
    };

    await searchMovies(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
  });
});
```

### Frontend Component Test

```javascript
describe('SearchBar Component', () => {
  test('Should call onSearch when form is submitted', () => {
    const mockSearch = jest.fn();
    const { getByRole } = render(<SearchBar onSearch={mockSearch} />);

    const input = getByRole('textbox');
    fireEvent.change(input, { target: { value: 'Inception' } });
    fireEvent.click(getByRole('button'));

    expect(mockSearch).toHaveBeenCalledWith('Inception');
  });
});
```

---

## Performance Metrics

### Target Metrics

| Metric | Target | Current |
|--------|--------|---------|
| Search Results Load | < 1s | - |
| Add to Favorites | < 500ms | - |
| Page Load | < 2s | - |
| First Contentful Paint | < 1.5s | - |
| Largest Contentful Paint | < 2.5s | - |

### Lighthouse Audit Targets

- Performance: > 90
- Accessibility: > 95
- Best Practices: > 95
- SEO: > 90

---

## Test Coverage Goals

- Controllers: 80%+ coverage
- Models: 90%+ coverage
- Components: 70%+ coverage
- Utils: 85%+ coverage

---

## Debugging Tips

### Backend Debugging

```javascript
// Add logging
console.log('Received search query:', req.query.search);
console.log('OMDb API Response:', response.data);

// Use debugger
debugger;

// Run with debugging
node --inspect server.js

// In Chrome: chrome://inspect
```

### Frontend Debugging

```javascript
// React DevTools Browser Extension
// Redux DevTools (if using Redux)

// Manual debugging
console.log('Search results:', movies);
console.log('Favorites:', favorites);
console.log('Component state:', state);
```

---

**Ready to test! Follow these guidelines for thorough quality assurance.** ✅
