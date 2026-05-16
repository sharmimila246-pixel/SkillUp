import express from 'express';
import { Op } from 'sequelize';
import { Message, User } from '../models/index.js';

const router = express.Router();

// Get messages between two users or for a group
router.get('/:id', async (req, res) => {
  const { senderId, isGroup } = req.query; // senderId is the current user
  try {
    let whereClause;
    if (isGroup === 'true') {
      whereClause = { groupId: req.params.id };
    } else {
      whereClause = {
        [Op.or]: [
          { senderId: senderId, receiverId: req.params.id },
          { senderId: req.params.id, receiverId: senderId }
        ]
      };
    }
    const messages = await Message.findAll({
      where: whereClause,
      order: [['createdAt', 'ASC']],
      include: [{ model: User, as: 'Sender', attributes: ['name'] }]
    });
    
    // Format for frontend
    const formattedMessages = messages.map(m => {
        const mJSON = m.toJSON();
        mJSON._id = m.id;
        mJSON.sender = mJSON.Sender;
        return mJSON;
    });
    
    res.json(formattedMessages);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Send a message
router.post('/send', async (req, res) => {
  const { senderId, receiverId, groupId, content } = req.body;
  try {
    const message = await Message.create({
      senderId,
      receiverId: receiverId || null,
      groupId: groupId || null,
      content
    });
    res.status(201).json(message);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
