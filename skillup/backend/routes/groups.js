import express from 'express';
import { Group, User } from '../models/index.js';

const router = express.Router();

// Get all groups
router.get('/', async (req, res) => {
  try {
    const groups = await Group.findAll({
      include: [
        { model: User, as: 'Admin', attributes: ['id', 'name'] },
        { model: User, as: 'Members', attributes: ['id', 'name'] }
      ]
    });
    // Transform to match frontend expectations
    const mappedGroups = groups.map(g => {
      const gJSON = g.toJSON();
      gJSON._id = g.id;
      gJSON.admin = gJSON.Admin;
      gJSON.members = gJSON.Members.map(m => {
        const mJSON = { ...m };
        mJSON._id = m.id;
        return mJSON;
      });
      return gJSON;
    });
    res.json(mappedGroups);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Create a group
router.post('/create', async (req, res) => {
  const { name, description, adminId, skills } = req.body;
  try {
    const group = await Group.create({
      name,
      description,
      adminId,
      skills
    });
    
    // Add admin to members automatically
    await group.addMember(adminId);
    
    res.status(201).json(group);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Join a group
router.post('/join/:id', async (req, res) => {
  const { userId } = req.body;
  try {
    const group = await Group.findByPk(req.params.id);
    if (!group) return res.status(404).json({ message: 'Group not found' });
    
    const user = await User.findByPk(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });
    
    await group.addMember(user);
    
    res.json({ message: 'Joined group successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Leave a group
router.post('/leave/:id', async (req, res) => {
  const { userId } = req.body;
  try {
    const group = await Group.findByPk(req.params.id);
    const user = await User.findByPk(userId);
    
    if (group && user) {
        await group.removeMember(user);
    }
    
    res.json({ message: 'Left group successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
