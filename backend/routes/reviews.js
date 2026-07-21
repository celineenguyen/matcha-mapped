const express = require('express');
const router = express.Router();
const axios = require('axios');

// GET Google reviews for a cafe by its google_place_id
router.get('/google/:place_id', async (req, res) => {
  const { place_id } = req.params;
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;

  try {
    const response = await axios.get(
      `https://maps.googleapis.com/maps/api/place/details/json`,
      {
        params: {
          place_id,
          fields: 'name,rating,reviews,photos,opening_hours,formatted_phone_number,website',
          key: apiKey
        }
      }
    );
    res.json(response.data.result);
  } catch (err) {
    console.error('Google Places error:', err.message);
    res.status(500).json({ error: 'Failed to fetch Google reviews' });
  }
});

// GET Yelp data for a cafe by name and location
router.get('/yelp', async (req, res) => {
  const { name, city } = req.query;
  const apiKey = process.env.YELP_API_KEY;

  try {
    const response = await axios.get(
      'https://api.yelp.com/v3/businesses/search',
      {
        headers: { Authorization: `Bearer ${apiKey}` },
        params: {
          term: name,
          location: `${city}, CA`,
          limit: 1,
          categories: 'coffee,tea'
        }
      }
    );

    const business = response.data.businesses[0];
    if (!business) return res.json(null);

    // Get the full business details including reviews
    const detailsResponse = await axios.get(
      `https://api.yelp.com/v3/businesses/${business.id}/reviews`,
      { headers: { Authorization: `Bearer ${apiKey}` } }
    );

    res.json({
      ...business,
      yelp_reviews: detailsResponse.data.reviews
    });
  } catch (err) {
    console.error('Yelp error:', err.message);
    res.status(500).json({ error: 'Failed to fetch Yelp data' });
  }
});

module.exports = router;