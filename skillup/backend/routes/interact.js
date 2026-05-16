import express from 'express';
import { Request, User } from '../models/index.js';

const router = express.Router();

// Send interaction request
router.post('/send', async (req, res) => {
  const { senderId, receiverId, message } = req.body;
  try {
    const existing = await Request.findOne({ where: { senderId, receiverId, status: 'pending' } });
    if (existing) return res.status(400).json({ message: 'Request already pending' });

    const request = await Request.create({ senderId, receiverId, message });
    res.status(201).json(request);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Respond to request
router.put('/respond', async (req, res) => {
  const { requestId, status } = req.body; // status: 'accepted' or 'rejected'
  try {
    const request = await Request.findByPk(requestId);
    if (!request) return res.status(404).json({ message: 'Request not found' });

    await request.update({ status });

    if (status === 'accepted') {
        const sender = await User.findByPk(request.senderId);
        const receiver = await User.findByPk(request.receiverId);
        if (sender && receiver) {
            await sender.addConnection(receiver);
            await receiver.addConnection(sender);
        }
    }

    res.json(request);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get requests received by a user
router.get('/:userId', async (req, res) => {
  try {
    const requests = await Request.findAll({ 
      where: { receiverId: req.params.userId, status: 'pending' },
      include: [{ model: User, as: 'Sender', attributes: ['id', 'name', 'email', 'skills'] }]
    });
    // Transform to match frontend expectations
    const mappedRequests = requests.map(r => {
      const rJSON = r.toJSON();
      rJSON._id = r.id;
      rJSON.sender = rJSON.Sender;
      return rJSON;
    });
    res.json(mappedRequests);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get requests sent by a user
router.get('/sent/:userId', async (req, res) => {
  try {
    const requests = await Request.findAll({ 
      where: { senderId: req.params.userId, status: 'pending' }
    });
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
