const config = {
  env: process.env.NODE_ENV || 'development',
  port: process.env.PORT || 5000,

  jwt: {
    secret: process.env.JWT_SECRET || 'secret_key',
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  },

  roles: {
    VIEWER: 'viewer',
    ANALYST: 'analyst',
    ADMIN: 'admin',
  },

  recordTypes: ['income', 'expense'],

  recordCategories: [
    'salary',
    'freelance',
    'investment',
    'food',
    'transport',
    'utilities',
    'shopping',
    'other',
  ],
};

module.exports = config;