import bcrypt from 'bcryptjs';
import { users, reports, analytics } from './config/db.js';

const seedDatabase = async () => {
  try {
    console.log('🌱 Starting In-Memory seeding...');
    const hashedPassword = await bcrypt.hash('123456', 10);

    // 1. Clear existing data
    users.length = 0;
    reports.length = 0;
    analytics.length = 0;

    // 2. Insert Users
    users.push({
      id: 1,
      username: 'Eco Admin',
      email: 'admin@eco.com',
      password_hash: hashedPassword,
      role: 'admin',
      eco_points: 5000,
      created_at: new Date()
    });

    users.push({
      id: 2,
      username: 'Eco Warrior',
      email: 'user@eco.com',
      password_hash: hashedPassword,
      role: 'user',
      eco_points: 1250,
      created_at: new Date()
    });

    // 3. Insert initial analytics
    analytics.push({
      id: 1,
      user_id: 2,
      carbon_offset: 15.4,
      waste_weight_kg: 42.0,
      recorded_at: new Date()
    });

    console.log('✅ Seeding completed! (Memory Store)');
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
  } finally {
    process.exit();
  }
};

seedDatabase();
