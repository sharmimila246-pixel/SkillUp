import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import sequelize from './config/database.js';
import { User, Group, Request, Message, Feedback } from './models/index.js';
import authRoutes from './routes/auth.js';
import userRoutes from './routes/users.js';
import interactRoutes from './routes/interact.js';
import groupRoutes from './routes/groups.js';
import chatRoutes from './routes/chat.js';
import accountantRoutes from './routes/accountant.js';
import publicDashboardRoutes from './routes/publicDashboard.js';
import feedbackRoutes from './routes/feedback.js';
import reportRoutes from './routes/reports.js';

import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/interact', interactRoutes);
app.use('/api/groups', groupRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/accountant', accountantRoutes);
app.use('/api/public-dashboard', publicDashboardRoutes);
app.use('/api/feedback', feedbackRoutes);
app.use('/api/reports', reportRoutes);

app.get('/', (req, res) => {
  res.send('SkillUp API is running...');
});

// Database Connection
sequelize.sync({ alter: true })
  .then(() => {
    console.log('MySQL Database connected and models synced');
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch(err => {
    console.error('MySQL connection error:', err);
  });
