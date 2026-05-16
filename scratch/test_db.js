import sequelize from './backend/config/database.js';
import { User } from './backend/models/index.js';

async function test() {
  try {
    await sequelize.authenticate();
    console.log('Database connection successful');
    const userCount = await User.count();
    console.log('Total users:', userCount);
    const users = await User.findAll({ limit: 1 });
    console.log('First user:', JSON.stringify(users[0], null, 2));
    process.exit(0);
  } catch (err) {
    console.error('Test failed:', err);
    process.exit(1);
  }
}

test();
