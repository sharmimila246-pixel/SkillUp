import express from 'express';

const router = express.Router();

// Public dashboard endpoint - no authentication required
router.get('/', (req, res) => {
  // Placeholder data for public dashboard; replace with real stats as needed
  const data = {
    message: 'Welcome to the public dashboard',
    stats: {
      totalUsers: 1234,
      activeGroups: 56,
      recentPosts: 78
    }
  };
  res.json(data);
});

export default router;
