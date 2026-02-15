const axios = require('axios');

const API_URL = 'http://localhost:5000/api/favorites';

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

async function addMovies() {
  console.log('🎬 Adding movies to favorites...\n');

  for (const movie of movies) {
    try {
      const response = await axios.post(API_URL, movie);
      console.log(`✅ Added: ${movie.title}`);
    } catch (error) {
      if (error.response && error.response.status === 409) {
        console.log(`⏭️  Skipped (already exists): ${movie.title}`);
      } else {
        console.log(`❌ Failed: ${movie.title} - ${error.message}`);
      }
    }
    // Small delay between requests
    await new Promise(resolve => setTimeout(resolve, 100));
  }

  console.log('\n✨ Done! Check your favorites at http://localhost:5173');
  process.exit(0);
}

addMovies().catch(err => {
  console.error('❌ Error:', err.message);
  process.exit(1);
});
