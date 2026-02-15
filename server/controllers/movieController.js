const axios = require('axios');

const searchMovies = async (req, res) => {
  try {
    const { search } = req.query;

    if (!search) {
      return res.status(400).json({ error: 'Search query is required' });
    }

    // Fetch data from OMDb API
    const response = await axios.get('https://www.omdbapi.com/', {
      params: {
        apikey: process.env.OMDB_API_KEY,
        s: search,
        type: 'movie',
      },
    });

    if (response.data.Response === 'False') {
      return res.status(404).json({ error: response.data.Error || 'No movies found' });
    }

    // Return the search results
    res.json({
      success: true,
      data: response.data.Search || [],
    });
  } catch (error) {
    console.error('Error searching movies:', error.message);
    res.status(500).json({
      error: 'Failed to search movies. Please try again later.',
    });
  }
};

module.exports = {
  searchMovies,
};
