# ✅ Setup Checklist - Complete Installation Guide

## Pre-requisites Check

### System Requirements
- [ ] Node.js 14+ installed (`node --version`)
- [ ] npm 6+ installed (`npm --version`)
- [ ] MongoDB installed locally OR MongoDB Atlas account created
- [ ] Code editor (VS Code recommended)
- [ ] Git installed (optional but recommended)

### API Requirements
- [ ] OMDb API account created at https://www.omdbapi.com/
- [ ] OMDb API key received and verified
- Note: Free plan = 1000 requests/day

### Knowledge Requirements
- [ ] Basic JavaScript understanding
- [ ] Familiarity with terminal/command line
- [ ] Understanding of APIs and REST
- [ ] Basic React or JavaScript

---

## Step 1: Backend Setup (Server)

### Install Backend Dependencies
```bash
cd server
npm install
```
- [ ] Command executed without errors
- [ ] `node_modules/` folder created
- [ ] `package-lock.json` created

### Configure Environment Variables
```bash
# The .env file is already provided, update it:
```
- [ ] Open `server/.env`
- [ ] Set `OMDB_API_KEY=your_key_from_omdbapi`
- [ ] Verify `MONGODB_URI` connection string
- [ ] Verify `PORT=5000`

**Example .env:**
```
OMDB_API_KEY=7b3b3d70
MONGODB_URI=mongodb://localhost:27017/movie-picker
PORT=5000
```

### Verify Backend Files
- [ ] `server.js` exists
- [ ] `package.json` exists
- [ ] `.env` file exists with values
- [ ] `controllers/` folder has 2 files
- [ ] `routes/` folder has 2 files
- [ ] `models/` folder has 1 file

### Database Setup

#### Option A: Use Local MongoDB
```bash
# Install MongoDB Community Edition
# Then start MongoDB:
mongod
```
- [ ] MongoDB running on `mongodb://localhost:27017`
- [ ] Verify with: `mongo` (should connect)

#### Option B: Use MongoDB Atlas (Cloud)
1. [ ] Visit https://www.mongodb.com/cloud/atlas
2. [ ] Create free account
3. [ ] Create cluster
4. [ ] Get connection string
5. [ ] Update `MONGODB_URI` in `.env`
   ```
   mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/movie-picker
   ```
6. [ ] Add your IP to IP whitelist

### Test Backend Server
```bash
# In server directory:
npm run dev
```
- [ ] Server starts with message: "🚀 Server running on..."
- [ ] Shows: "✅ Connected to MongoDB"
- [ ] No errors in console

### Test Backend API (in new terminal)
```bash
# Test health endpoint:
curl http://localhost:5000/api/health
```
- [ ] Returns: `{"status":"Server is running"}`

### Test OMDb API Integration
```bash
curl "http://localhost:5000/api/movies?search=matrix"
```
- [ ] Returns JSON with movie results
- [ ] Shows title, year, imdbID, poster

**If this step fails:**
- [ ] Check OMDB_API_KEY in console
- [ ] Verify API key is correct and active
- [ ] Check internet connection
- [ ] Try a different search term

---

## Step 2: Frontend Setup (Client)

### Install Frontend Dependencies
```bash
# Open new terminal:
cd client
npm install
```
- [ ] Command executed without errors
- [ ] `node_modules/` folder created
- [ ] `package-lock.json` created

### Verify Frontend Files
- [ ] `src/App.jsx` exists
- [ ] `src/api.js` exists
- [ ] `src/index.css` exists
- [ ] `src/components/` has 5 files
- [ ] `index.html` exists
- [ ] `vite.config.js` exists

### Check Configuration
- [ ] `src/api.js` has correct API_BASE_URL
- [ ] Should be: `http://localhost:5000/api`

### Start Frontend Dev Server
```bash
# In client directory:
npm run dev
```
- [ ] Server starts with message about localhost port
- [ ] Usually: "http://localhost:5173"
- [ ] No errors in console

### First Visit to Application
1. [ ] Open browser to http://localhost:5173
2. [ ] See "🎬 Movie Picker" heading
3. [ ] See search interface
4. [ ] See "Search Movies" and "Favorites (0)" tabs
5. [ ] No console errors (check DevTools)

---

## Step 3: Test Complete Workflow

### Test 1: Search for Movies
1. [ ] Click on search input field
2. [ ] Type "The Matrix"
3. [ ] Click Search button (or press Enter)
4. [ ] See loading spinner briefly
5. [ ] Results display in grid
6. [ ] Shows multiple Matrix-related movies
7. [ ] Each movie card shows: Poster, Title, Year, "Add to Favorites"

**If search fails:**
- [ ] Check backend is still running
- [ ] Check browser console for errors
- [ ] Verify API key in .env
- [ ] Try: `curl http://localhost:5000/api/movies?search=matrix`

### Test 2: Add Movie to Favorites
1. [ ] Click "Add to Favorites" on first movie
2. [ ] See success message (green notification)
3. [ ] Message says something like "✓ 'The Matrix' added to favorites!"
4. [ ] Button changes to "Remove"
5. [ ] Favorites count increases to (1)
6. [ ] No errors in console

**If this fails:**
- [ ] Check MongoDB is running
- [ ] Check backend console for errors
- [ ] Verify MongoDB connection string

### Test 3: Add Second Movie
1. [ ] Search for another movie: "Inception"
2. [ ] See results for Inception
3. [ ] Click "Add to Favorites" on first Inception movie
4. [ ] Success message appears
5. [ ] Favorites count increases to (2)

### Test 4: View Favorites
1. [ ] Click "❤️ Favorites" tab
2. [ ] See both movies you added
3. [ ] Both show correct poster, title, year
4. [ ] Both have "Remove" button

### Test 5: Remove from Favorites
1. [ ] Click "Remove" on one movie
2. [ ] Success message appears
3. [ ] Movie disappears from list
4. [ ] Favorites count decreases to (1)
5. [ ] Remaining movie still visible

### Test 6: Search After Favorites
1. [ ] Click "Search Movies" tab
2. [ ] Search for "Avatar"
3. [ ] See Avatar movies in grid
4. [ ] Click "Add to Favorites" on one
5. [ ] Success message appears
6. [ ] Check Favorites tab - movie is there
7. [ ] Tab counter shows (2)

---

## Troubleshooting Checklist

### Issue: "Cannot GET /api/movies"
- [ ] Backend server is running? (`npm run dev` in server/)
- [ ] Is it on port 5000?
- [ ] Check firewall/antivirus blocking port 5000

**Solution:**
```bash
# Kill process on port 5000
# Windows: netstat -ano | findstr :5000
# Mac/Linux: lsof -i :5000

# Try different port by updating .env
PORT=5001
```

### Issue: "No movies found" always appears
- [ ] Is OMDB_API_KEY set correctly in .env?
- [ ] Is API key active on omdbapi.com?
- [ ] Have you exceeded 1000 requests today?

**Solution:**
```bash
# Test API key directly:
curl "https://www.omdbapi.com/?apikey=YOUR_KEY&s=matrix"

# Should return JSON, not error
```

### Issue: MongoDB Connection Error
- [ ] Is MongoDB running?
  - Local: `mongod` command
  - Atlas: Check cluster is online

**Solution:**
```bash
# For local MongoDB:
mongod  # Start MongoDB
# Terminal 2:
cd server
npm run dev

# For Atlas:
# Check connection string in .env has username:password
```

### Issue: Blank page or white screen
- [ ] Open browser DevTools (F12)
- [ ] Check Console tab for errors
- [ ] Check Network tab - is API responding?
- [ ] Try clearing browser cache (Ctrl+Shift+Delete)

**Common errors:**
```
401 Unauthorized - Check API key
404 Not Found - Backend not running
CORS error - Check CORS settings
```

### Issue: Cannot connect to localhost:5173
- [ ] Is frontend dev server running? (`npm run dev` in client/)
- [ ] Check terminal for actual port number
- [ ] Try: http://localhost:5173/ (try without slash at end)
- [ ] Firewall blocking?

### Issue: Movies not saving to favorites
- [ ] MongoDB running?
- [ ] Connection string correct in .env?
- [ ] Check backend console for errors
- [ ] Try: `curl http://localhost:5000/api/favorites` (should be empty array)

---

## Performance Testing Checklist

### Browser Performance
- [ ] Open DevTools → Performance tab
- [ ] Record search operation
- [ ] Check Frame rate: Should be ~60 FPS
- [ ] Check First Paint: Should be < 1 second
- [ ] No red performance warnings

### Network Performance
- [ ] Open DevTools → Network tab
- [ ] Perform search
- [ ] Check API response time: Should be < 2 seconds
- [ ] Check response size: Should be < 50KB
- [ ] Status codes: All should be 200 or 201

### Database Performance
- [ ] Add 10+ favorites
- [ ] Load favorites page
- [ ] Should load instantly (< 100ms)
- [ ] No lag when switching tabs

---

## Security Checklist

✅ Security verified:
- [ ] `.env` file is in `.gitignore` (secrets safe)
- [ ] API key not visible in frontend code
- [ ] CORS configured (only allows localhost in dev)
- [ ] Input validation on search
- [ ] No sensitive data in console logs

---

## Mobile Responsiveness Check

### Mobile (320px - 480px)
- [ ] Search bar takes full width
- [ ] Movies display in 2-column grid
- [ ] Text is readable (16px+)
- [ ] Buttons are easy to tap (44px+)
- [ ] No horizontal scroll

### Tablet (481px - 768px)
- [ ] Search bar and button fit nicely
- [ ] Movies display in 3-column grid
- [ ] All text readable
- [ ] Touch-friendly interactions

### Desktop (769px+)
- [ ] Search bar with good padding
- [ ] Movies display in 4-5 column grid
- [ ] Optimal spacing
- [ ] Hover effects on cards

---

## Advanced Features Verification

### Optional: Duplicate Prevention
- [ ] Try adding same movie twice
- [ ] Second attempt shows error: "Movie already in favorites"
- [ ] Movie not added twice

### Optional: Message Auto-Dismiss
- [ ] Add movie to favorites
- [ ] See success message
- [ ] Wait 5 seconds
- [ ] Message automatically disappears

### Optional: Movie Modal
- [ ] Modal code exists in components
- [ ] Ready to be integrated for future use

---

## Documentation Review Checklist

### Verify You Have:
- [ ] **README.md** - Full feature guide
- [ ] **QUICKSTART.md** - 5-minute setup
- [ ] **ARCHITECTURE.md** - System design
- [ ] **DEPLOYMENT.md** - Production guide
- [ ] **TESTING.md** - Testing guide
- [ ] **PROJECT_STRUCTURE.md** - File organization

---

## Before Deploying Checklist

### Code Quality
- [ ] No console errors or warnings
- [ ] No unused variables (check ESLint)
- [ ] Comments explain complex logic
- [ ] Variable names are meaningful

### Backend
- [ ] All endpoints tested and working
- [ ] Error handling in place
- [ ] Environment variables configured
- [ ] Database connection stable
- [ ] Security measures in place

### Frontend
- [ ] All features tested
- [ ] Responsive on all devices
- [ ] Loading states working
- [ ] Error messages user-friendly
- [ ] Performance acceptable

### Testing
- [ ] Search works reliably
- [ ] Favorites save correctly
- [ ] Remove functionality works
- [ ] No data loss issues
- [ ] All user interactions smooth

---

## Final Verification

Run through complete user flow one more time:

1. [ ] Application loads in browser (http://localhost:5173)
2. [ ] Can search for "Avatar" and see results
3. [ ] Can add movie to favorites
4. [ ] Favorites count updates
5. [ ] Can view favorites in separate tab
6. [ ] Can remove favorite
7. [ ] Can search again
8. [ ] Can add more favorites
9. [ ] Dark theme displays correctly
10. [ ] Responsive on mobile device view

---

## Success! 🎉

If all checkmarks are complete, your Movie Picker application is:
- ✅ Fully installed
- ✅ Properly configured
- ✅ Tested and working
- ✅ Ready to use
- ✅ Production-ready

---

## Next Steps

### Development
- Customize colors and styling
- Add new features
- Improve user experience
- Write unit tests

### Deployment
- See **DEPLOYMENT.md** for options
- Deploy backend (Heroku, Railway, etc.)
- Deploy frontend (Netlify, Vercel, etc.)
- Set up production database
- Configure domain and SSL

### Maintenance
- Monitor application performance
- Fix bugs as discovered
- Update dependencies regularly
- Back up database
- Check logs for errors

---

**Congratulations! Your MERN Movie Picker is ready to use! 🎬** 

For any issues, refer to the **TESTING.md** and **TROUBLESHOOTING** section of **README.md**.
