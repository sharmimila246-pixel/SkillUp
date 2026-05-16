import express from 'express';
import { Op } from 'sequelize';
import { User, Group } from '../models/index.js';

const router = express.Router();

// Get all users (except self)
router.get('/', async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: { exclude: ['password'] }
    });
    
    // Add _id for frontend compatibility
    const usersMapped = users.map(u => {
      const uJSON = u.toJSON();
      uJSON._id = u.id;
      return uJSON;
    });
    res.json(usersMapped);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single user by ID
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: { exclude: ['password'] },
      include: [
        { model: User, as: 'Connections', attributes: ['id', 'name', 'email', 'skills'] },
        { model: Group, as: 'JoinedGroups', attributes: ['id', 'name', 'description'] }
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
    res.status(500).json({ message: 'Server error' });
  }
});

// Search users by skill
router.get('/search', async (req, res) => {
  const { skill } = req.query;
  try {
    const allUsers = await User.findAll({
      attributes: { exclude: ['password'] }
    });
    
    const users = allUsers.filter(u => 
      u.skills && u.skills.some(s => s.toLowerCase().includes(skill.toLowerCase()))
    );
    
    // Add _id for frontend compatibility
    const usersMapped = users.map(u => {
      const uJSON = u.toJSON();
      uJSON._id = u.id;
      return uJSON;
    });
    
    res.json(usersMapped);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update profile (bio and skills)
router.put('/profile', async (req, res) => {
  const { userId, bio, skills } = req.body;
  try {
    const user = await User.findByPk(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });
    
    await user.update({ 
      bio: bio !== undefined ? bio : user.bio, 
      skills: skills !== undefined ? skills : user.skills 
    });
    
    const updatedUser = await User.findByPk(userId, { attributes: { exclude: ['password'] } });
    res.json(updatedUser);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update profile skills
router.put('/profile/skills', async (req, res) => {
  const { userId, skills } = req.body;
  try {
    const user = await User.findByPk(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });
    
    await user.update({ skills });
    
    const updatedUser = await User.findByPk(userId, { attributes: { exclude: ['password'] } });
    res.json(updatedUser);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get users by enrolled course
router.get('/course/:courseName', async (req, res) => {
  try {
    const users = await User.findAll({
      where: { enrolledCourse: req.params.courseName },
      attributes: ['id', 'name', 'email', 'skills', 'bio']
    });
    // Add _id for frontend compatibility
    const usersMapped = users.map(u => {
      const uJSON = u.toJSON();
      uJSON._id = u.id;
      return uJSON;
    });
    res.json(usersMapped);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
