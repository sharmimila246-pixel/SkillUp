import express from 'express';
import { Report, User } from '../models/index.js';
import { authenticate } from '../middleware/authenticate.js';

const router = express.Router();

// Submit a new report
router.post('/', authenticate, async (req, res) => {
  try {
    const { reportedId, reason, description } = req.body;
    const reporterId = req.user.id;

    if (!reportedId || !reason) {
      return res.status(400).json({ message: 'Reported ID and reason are required' });
    }

    if (reporterId === parseInt(reportedId)) {
      return res.status(400).json({ message: 'You cannot report yourself' });
    }

    const report = await Report.create({
      reporterId,
      reportedId,
      reason,
      description
    });

    res.status(201).json(report);
  } catch (error) {
    console.error('Error submitting report:', error);
    res.status(500).json({ message: 'Server error while submitting report' });
  }
});

// Get reports (for admin/accountant)
router.get('/', authenticate, async (req, res) => {
  try {
    if (req.user.role !== 'accountant') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const reports = await Report.findAll({
      include: [
        { model: User, as: 'Reporter', attributes: ['id', 'name', 'email'] },
        { model: User, as: 'ReportedUser', attributes: ['id', 'name', 'email'] }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.json(reports);
  } catch (error) {
    console.error('Error fetching reports:', error);
    res.status(500).json({ message: 'Server error while fetching reports' });
  }
});

export default router;
