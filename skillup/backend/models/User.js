import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false
  },
  skills: {
    type: DataTypes.JSON, // Store array of strings
    defaultValue: []
  },
  bio: {
    type: DataTypes.TEXT,
    defaultValue: ''
  },
  role: {
    type: DataTypes.ENUM('student', 'admin', 'accountant'),
    defaultValue: 'student'
  },
  enrolledCourse: {
    type: DataTypes.ENUM(
      'Full Stack', 'AIML', 'Quantum', 'Cloud Computing', 'Gen AI', 
      'MongoDB', 'MySQL', 'MERN Stack', 'MEAN Stack', 'Prompt Engineering'
    ),
    allowNull: true
  }
}, {
  timestamps: true,
  tableName: 'users'
});

export default User;
