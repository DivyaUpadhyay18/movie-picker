// Mock MongoDB for demonstration
// This stores data in memory - it will reset when server restarts
// For production, use real MongoDB

let moviesDatabase = [];
let nextId = 1;

class MockMovie {
  constructor(data) {
    this._id = nextId++;
    this.title = data.title;
    this.year = data.year;
    this.imdbID = data.imdbID;
    this.poster = data.poster;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }
}

// Mock Mongoose Model
const Movie = {
  find: async () => {
    return moviesDatabase;
  },

  findOne: async (query) => {
    return moviesDatabase.find(m => m.imdbID === query.imdbID);
  },

  findByIdAndDelete: async (id) => {
    const index = moviesDatabase.findIndex(m => m._id == id);
    if (index > -1) {
      const deleted = moviesDatabase[index];
      moviesDatabase.splice(index, 1);
      return deleted;
    }
    return null;
  },

  countDocuments: async () => {
    return moviesDatabase.length;
  },

  deleteMany: async () => {
    moviesDatabase = [];
    return { deletedCount: moviesDatabase.length };
  },

  // Constructor for creating new documents
  constructor: function(data) {
    return new MockMovie(data);
  }
};

// Add method to create and save
Movie.create = async (data) => {
  const movie = new MockMovie(data);
  moviesDatabase.push(movie);
  return movie;
};

// Prototype save method
MockMovie.prototype.save = async function() {
  moviesDatabase.push(this);
  return this;
};

module.exports = Movie;
