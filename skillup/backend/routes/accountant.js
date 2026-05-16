import express from 'express';
import { User } from '../models/index.js';
import { authenticate, authorize } from '../middleware/authenticate.js';

const router = express.Router();

// Get accountant's own profile
router.get('/profile', authenticate, authorize('accountant'), async (req, res) => {
  try {
    const { Group } = await import('../models/index.js'); // Ensure Group is available
    const user = await User.findByPk(req.user.id, { 
      attributes: { exclude: ['password'] },
      include: [
        { model: User, as: 'Connections', attributes: ['id', 'name', 'email', 'skills'] },
        { model: Group, as: 'JoinedGroups', attributes: ['id', 'name', 'description', 'members'] }
      ]
    });
    if (!user) return res.status(404).json({ message: 'User not found' });
    
    // Transform associations to match frontend expectations
    const userData = user.toJSON();
    userData._id = user.id;
    userData.connections = userData.Connections || [];
    userData.groups = userData.JoinedGroups || [];
    
    res.json(userData);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

export default router;
