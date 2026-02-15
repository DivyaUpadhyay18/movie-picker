// In-memory movie storage (no MongoDB required)
const storage = [];
let nextId = 1;

const Movie = {
  // Find all movies
  find: async () => {
    return [...storage].sort((a, b) => b.createdAt - a.createdAt);
  },

  // Find one by query
  findOne: async (query) => {
    if (query.imdbID) {
      return storage.find(m => m.imdbID === query.imdbID);
    }
    return null;
  },

  // Find by ID and delete
  findByIdAndDelete: async (id) => {
    const index = storage.findIndex(m => m._id == id);
    if (index > -1) {
      const deleted = storage[index];
      storage.splice(index, 1);
      return deleted;
    }
    return null;
  },

  // Count documents
  countDocuments: async () => {
    return storage.length;
  },

  // Delete many
  deleteMany: async () => {
    const count = storage.length;
    storage.length = 0;
    return { deletedCount: count };
  },

  // Create a new movie
  create: (data) => {
    const movie = {
      _id: nextId++,
      title: data.title,
      year: data.year || 'N/A',
      imdbID: data.imdbID,
      poster: data.poster || 'https://via.placeholder.com/300x450?text=No+Poster',
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    return {
      ...movie,
      save: async () => {
        storage.push(movie);
        return movie;
      }
    };
  }
};

// Constructor function
function MovieModel(data) {
  const movie = {
    _id: nextId++,
    title: data.title,
    year: data.year || 'N/A',
    imdbID: data.imdbID,
    poster: data.poster || 'https://via.placeholder.com/300x450?text=No+Poster',
    createdAt: new Date(),
    updatedAt: new Date()
  };

  return {
    ...movie,
    save: async function() {
      storage.push(this);
      return this;
    }
  };
}

// Merge constructor with static methods
Object.assign(MovieModel, Movie);

console.log('📦 Using in-memory storage for movies');

module.exports = MovieModel;
