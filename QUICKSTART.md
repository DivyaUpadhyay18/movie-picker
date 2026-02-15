# Quick Start Guide - Movie Picker

## 🚀 Get Started in 5 Minutes

### Step 1: Clone or Download the Project
```bash
cd movie picker
```

### Step 2: Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Update .env with your OMDb API key
# (Get free key from https://www.omdbapi.com/)

# Start the backend
npm run dev
```
✅ Backend running on `http://localhost:5000`

### Step 3: Frontend Setup (in a new terminal)

```bash
# Navigate to client directory
cd client

# Install dependencies
npm install

# Start the frontend
npm run dev
```
✅ Frontend running on `http://localhost:5173`

### Step 4: Open in Browser
```
http://localhost:5173
```

---

## 🔧 Requirements

- Node.js 14+
- MongoDB running locally or MongoDB Atlas account
- OMDb API key (free: https://www.omdbapi.com/)

## 📝 Configuration Files

### Backend (.env)
```
OMDB_API_KEY=your_omdb_api_key
MONGODB_URI=mongodb://localhost:27017/movie-picker
PORT=5000
```

### MongoDB Connection
**Local:** `mongodb://localhost:27017/movie-picker`
**Cloud (Atlas):** `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/movie-picker`

## 🧪 Test the Application

1. **Search for a Movie:**
   - Go to "🔍 Search Movies" tab
   - Type "Matrix", "Avatar", "Inception", etc.
   - Click Search

2. **Add to Favorites:**
   - Click "Add to Favorites" button
   - See success message

3. **View Favorites:**
   - Click "❤️ Favorites" tab
   - See saved movies

4. **Remove from Favorites:**
   - Click "Remove" button
   - Movie removed from list

## 🐛 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Port 5000 in use | Change PORT in .env to 5001 |
| MongoDB not found | Start MongoDB: `mongod` or use Atlas |
| Cannot find OMDb API key | Register at https://www.omdbapi.com/ |
| CORS error | Check backend is running on 5000 |
| Blank page in frontend | Check browser console for errors |

## 📂 Project Structure
```
movie-picker/
├── server/              # Backend (Express + MongoDB)
├── client/              # Frontend (React + Vite)
└── README.md           # Full documentation
```

## 💡 Key Features

✨ Real-time movie search from OMDb API
❤️  Save and manage favorite movies
🎨 Dark theme with responsive design
⚡ Modern React with async/await
💾 MongoDB for persistent storage

## 🎓 Learning Points

- **Backend:** Express, RESTful APIs, MongoDB with Mongoose
- **Frontend:** React Hooks, State Management, Components
- **Integration:** Axios, Environment Variables, CORS
- **Best Practices:** Async/await, Error Handling, Clean Code

## 📚 Next Steps

After running successfully:

1. Explore the code structure
2. Try modifying styles in `client/src/index.css`
3. Add new features (see README.md for ideas)
4. Deploy to production (Heroku, Vercel, Netlify)

## 🚀 Build for Production

```bash
# Frontend
cd client
npm run build

# Output in client/dist/

# Backend should be deployed separately to a server/platform
```

---

**You're all set! Enjoy building! 🎬**
