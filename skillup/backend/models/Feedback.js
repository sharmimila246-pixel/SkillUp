import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Feedback = sequelize.define('Feedback', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  rating: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 1,
      max: 5
    }
  },
  comment: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  fromUserId: {
    type: DataTypes.INTEGER,
    allowNull: true // Could be anonymous, but usually we want to know
  }
}, {
  timestamps: true,
  tableName: 'feedback'
});

export default Feedback;
