import User from './User.js';
import Group from './Group.js';
import Request from './Request.js';
import Message from './Message.js';
import Feedback from './Feedback.js';
import Report from './Report.js';

// User <-> User (Connections Many-to-Many)
User.belongsToMany(User, { as: 'Connections', through: 'UserConnections', foreignKey: 'userId', otherKey: 'connectionId' });

// Group <-> User (Admin One-to-Many)
User.hasMany(Group, { foreignKey: 'adminId', as: 'AdministeredGroups' });
Group.belongsTo(User, { foreignKey: 'adminId', as: 'Admin' });

// Group <-> User (Members Many-to-Many)
User.belongsToMany(Group, { as: 'JoinedGroups', through: 'GroupMembers', foreignKey: 'userId' });
Group.belongsToMany(User, { as: 'Members', through: 'GroupMembers', foreignKey: 'groupId' });

// Request <-> User
User.hasMany(Request, { foreignKey: 'senderId', as: 'SentRequests' });
Request.belongsTo(User, { foreignKey: 'senderId', as: 'Sender' });

User.hasMany(Request, { foreignKey: 'receiverId', as: 'ReceivedRequests' });
Request.belongsTo(User, { foreignKey: 'receiverId', as: 'Receiver' });

// Message <-> User
User.hasMany(Message, { foreignKey: 'senderId', as: 'SentMessages' });
Message.belongsTo(User, { foreignKey: 'senderId', as: 'Sender' });

User.hasMany(Message, { foreignKey: 'receiverId', as: 'ReceivedMessages' });
Message.belongsTo(User, { foreignKey: 'receiverId', as: 'Receiver' });

// Message <-> Group
Group.hasMany(Message, { foreignKey: 'groupId', as: 'GroupMessages' });
Message.belongsTo(Group, { foreignKey: 'groupId', as: 'Group' });

// Feedback <-> User
User.hasMany(Feedback, { foreignKey: 'userId', as: 'Feedbacks' });
Feedback.belongsTo(User, { foreignKey: 'userId', as: 'User' });

Feedback.belongsTo(User, { foreignKey: 'fromUserId', as: 'FromUser' });
User.hasMany(Feedback, { foreignKey: 'fromUserId', as: 'SentFeedbacks' });

// Report <-> User
User.hasMany(Report, { foreignKey: 'reporterId', as: 'SubmittedReports' });
Report.belongsTo(User, { foreignKey: 'reporterId', as: 'Reporter' });

User.hasMany(Report, { foreignKey: 'reportedId', as: 'ReceivedReports' });
Report.belongsTo(User, { foreignKey: 'reportedId', as: 'ReportedUser' });

export { User, Group, Request, Message, Feedback, Report };
