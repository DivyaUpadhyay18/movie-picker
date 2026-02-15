require('dotenv').config();
const mongoose = require('mongoose');
const Movie = require('./models/Movie');

const movies = [
  {
    title: 'The Matrix',
    year: '1999',
    imdbID: 'tt0133093',
    poster: 'https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDg4YzQ3OTk3NzA1XkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg'
  },
  {
    title: 'Inception',
    year: '2010',
    imdbID: 'tt1375666',
    poster: 'https://m.media-amazon.com/images/M/MV5BMjAxMzc5ZDctNDAxNC00MzA5LTk3OTAtMDA0ZTZmNjlkNmM1XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg'
  },
  {
    title: 'Avatar',
    year: '2009',
    imdbID: 'tt0499549',
    poster: 'https://m.media-amazon.com/images/M/MV5BMjEyOTA2Mzk1Nl5BMl5BanBnXkFtZTcwOTk0MTI5OQ@@._V1_SX300.jpg'
  },
  {
    title: 'Interstellar',
    year: '2014',
    imdbID: 'tt0816692',
    poster: 'https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMGZkNWIyODZiXkEyXkFqcGdeQXVyMzQ0MjM5NjU@._V1_SX300.jpg'
  },
  {
    title: 'The Dark Knight',
    year: '2008',
    imdbID: 'tt0468569',
    poster: 'https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODg0MTUzOQ@@._V1_SX300.jpg'
  },
  {
    title: 'Forrest Gump',
    year: '1994',
    imdbID: 'tt0109830',
    poster: 'https://m.media-amazon.com/images/M/MV5BNWIwODRlYzEtYzA5ZS00MzE1LWIwNjktMDJmMGUwOGNmYTEwXkEyXkFqcGdeQXVyMTQxNzMzNDA@._V1_SX300.jpg'
  },
  {
    title: 'The Shawshank Redemption',
    year: '1994',
    imdbID: 'tt0111161',
    poster: 'https://m.media-amazon.com/images/M/MV5BNDE3ODcxYzMtY2lkMS00MjEyLWE2ZDItZDdhYjg5MmVlMjVmXkEyXkFqcGdeQXVyNjAwNDUxODI@._V1_SX300.jpg'
  },
  {
    title: 'Titanic',
    year: '1997',
    imdbID: 'tt0120338',
    poster: 'https://m.media-amazon.com/images/M/MV5BMDdmZGU3NDQtY2E5My00ZTZhLWI1N2gtYjk3MmFkYjliZDU1XkEyXkFqcGdeQXVyNTA4NzY1MzY@._V1_SX300.jpg'
  }
];

async function seedDatabase() {
  try {
    console.log('🔄 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/movie-picker', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    console.log('\n🗑️  Clearing existing movies...');
    await Movie.deleteMany({});
    console.log('✅ Database cleared');

    console.log('\n📝 Adding movies...\n');
    for (const movie of movies) {
      try {
        const newMovie = new Movie(movie);
        await newMovie.save();
        console.log(`✅ Added: ${movie.title}`);
      } catch (error) {
        if (error.code === 11000) {
          console.log(`⏭️  Skipped (already exists): ${movie.title}`);
        } else {
          console.log(`❌ Error adding ${movie.title}:`, error.message);
        }
      }
    }

    console.log('\n✨ Seeding complete!');
    console.log(`\n📊 Total movies in database: ${await Movie.countDocuments()}`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

seedDatabase();
