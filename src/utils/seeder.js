require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/database');
const User = require('../models/User');
const FinancialRecord = require('../models/FinancialRecord');

const seedUsers = [
  {
    name: 'Super Admin',
    email: 'admin@gmail.com',
    password: 'Admin@1234',
    role: 'admin',
    status: 'active',
  },
  {
    name: 'Virat Analyst',
    email: 'analyst@gmail.com',
    password: 'Analyst@1234',
    role: 'analyst',
    status: 'active',
  },
  {
    name: 'Dhoni Viewer',
    email: 'viewer@gmail.com',
    password: 'Viewer@1234',
    role: 'viewer',
    status: 'active',
  },
];

const generateRecords = (userId) => {
  const categories = ['salary', 'freelance', 'food', 'transport', 'utilities', 'entertainment'];
  const types = ['income', 'expense'];
  const records = [];

  for (let i = 0; i < 30; i++) {
    const type = types[Math.floor(Math.random() * types.length)];

    const category =
      type === 'income'
        ? ['salary', 'freelance', 'investment'][Math.floor(Math.random() * 3)]
        : categories.slice(2)[Math.floor(Math.random() * 4)];

    const date = new Date();
    date.setDate(date.getDate() - Math.floor(Math.random() * 180));

    records.push({
      amount: parseFloat((Math.random() * 5000 + 100).toFixed(2)),
      type,
      category,
      date,
      notes: `Seeded ${type} record`,
      user: userId,
    });
  }

  return records;
};

const seed = async () => {
  await connectDB();

  console.log('Clearing existing data...');
  await User.deleteMany({});
  await FinancialRecord.deleteMany({});

  console.log('Creating users...');
  const createdUsers = await User.insertMany(seedUsers);

  const admin = createdUsers.find((u) => u.role === 'admin');

  console.log('Creating records...');
  const records = generateRecords(admin._id);
  await FinancialRecord.insertMany(records);

  console.log('Seeding complete!');

  createdUsers.forEach((u) => {
    const match = seedUsers.find((s) => s.email === u.email);
    console.log(`${u.role} | ${u.email} | password: ${match.password}`);
  });


  mongoose.disconnect();
};

seed().catch((err) => {
  console.error('Seeding failed:', err.message);
  mongoose.disconnect();
  process.exit(1);
});