import express from 'express';
import { Feedback, User } from '../models/index.js';

const router = express.Router();

// Get feedbacks for a user
router.get('/:userId', async (req, res) => {
  try {
    const feedbacks = await Feedback.findAll({
      where: { userId: req.params.userId },
      include: [{ model: User, as: 'FromUser', attributes: ['id', 'name'] }],
      order: [['createdAt', 'DESC']]
    });
    res.json(feedbacks);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Post a new feedback
router.post('/', async (req, res) => {
  const { userId, fromUserId, rating, comment } = req.body;
  try {
    const feedback = await Feedback.create({ userId, fromUserId, rating, comment });
    const fullFeedback = await Feedback.findByPk(feedback.id, {
      include: [{ model: User, as: 'FromUser', attributes: ['id', 'name'] }]
    });
    res.status(201).json(fullFeedback);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
