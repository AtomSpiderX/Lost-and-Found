import bcrypt from 'bcryptjs';
import { User, Post } from './models/index.ts';
import { isConnected } from './db.ts';

export const seedDatabase = async () => {
  if (!isConnected()) {
    console.log('Skipping seed: Database not connected.');
    return;
  }
  try {
    const userCount = await User.countDocuments();
    
    console.log('Seeding fake data...');

    const hashedPassword = await bcrypt.hash('password123', 10);
    
    // Create or find Demo Users
    let demoUser = await User.findOne({ email: 'demo@example.com' });
    if (!demoUser) {
      demoUser = await User.create({
        name: 'John Finder',
        email: 'demo@example.com',
        password: hashedPassword,
        role: 'user'
      });
    }

    let adminUser = await User.findOne({ email: 'admin@foundit.com' });
    if (!adminUser) {
      adminUser = await User.create({
        name: 'System Admin',
        email: 'admin@foundit.com',
        password: hashedPassword,
        role: 'admin'
      });
    }

    let testUser = await User.findOne({ email: 'test@test.com' });
    if (!testUser) {
      testUser = await User.create({
        name: 'Test Account',
        email: 'test@test.com',
        password: hashedPassword,
        role: 'user'
      });
    }

    // Only insert posts if none exist
    const postCount = await Post.countDocuments();
    if (postCount === 0) {
      // Create Sample Posts
      await Post.insertMany([
        {
          title: 'Student ID Card - Rahul S.',
          description: 'Found an ID card near the Library entrance. The name on the card is Rahul Sharma.',
          category: 'ID Card',
          location: 'Library Entrance',
          date: new Date(),
          type: 'FOUND',
          status: 'FOUND',
          contactInfo: 'Available at Library Front Desk',
          userId: adminUser._id,
          image: 'https://images.unsplash.com/photo-1614036417651-efe591214971?q=80&w=1000&auto=format&fit=crop'
        },
        {
          title: 'Milton Water Bottle',
          description: 'Blue Milton water bottle left in Room 402 after the Math lecture.',
          category: 'Water Bottle',
          location: 'Block A - Room 402',
          date: new Date(),
          type: 'FOUND',
          status: 'FOUND',
          contactInfo: '555-0808',
          userId: demoUser._id,
          image: 'https://images.unsplash.com/photo-1602143399827-bd95ef6f436d?q=80&w=1000&auto=format&fit=crop'
        },
        {
          title: 'Casio Scientific Calculator',
          description: 'Lost my FX-991EX calculator in the Cafeteria. It has a small sticker of a dragon on the back.',
          category: 'Calculator',
          location: 'Campus Cafeteria',
          date: new Date(Date.now() - 86400000),
          type: 'LOST',
          status: 'LOST',
          contactInfo: '555-0303',
          userId: testUser._id,
          image: 'https://images.unsplash.com/photo-1574607383476-f517f220d35b?q=80&w=1000&auto=format&fit=crop'
        },
        {
          title: 'Apple AirPods Case',
          description: 'Found a white AirPods Pro case in the Gym.',
          category: 'Electronics',
          location: 'Student Gym',
          date: new Date(Date.now() - 43200000),
          type: 'FOUND',
          status: 'FOUND',
          contactInfo: 'Contact 555-0909',
          userId: adminUser._id,
          image: 'https://images.unsplash.com/photo-1588423770574-910ae26c8595?q=80&w=1000&auto=format&fit=crop'
        },
        {
          title: 'House Keys with Keychain',
          description: 'Lost a set of keys with a Yoda keychain near the C-Block parking.',
          category: 'Keys',
          location: 'C-Block Parking',
          date: new Date(Date.now() - 129600000),
          type: 'LOST',
          status: 'LOST',
          contactInfo: 'Please DM me if found!',
          userId: testUser._id,
          image: 'https://images.unsplash.com/photo-1616194200812-7bb3968600cd?q=80&w=1000&auto=format&fit=crop'
        }
      ]);
    }

    console.log('\n------------------------------------------------------------');
    console.log('DATABASE SEEDED SUCCESSFULLY');
    console.log('------------------------------------------------------------');
    console.log('TEST CREDENTIALS:');
    console.log('Email: test@test.com');
    console.log('Password: password123');
    console.log('------------------------------------------------------------\n');
  } catch (error) {
    console.error('Seeding failed:', error);
  }
};
