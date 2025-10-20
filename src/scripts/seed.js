/**
 * Simple seed script to create a few mock transactions.
 * Run: npm run seed
 */
const db = require('../config/db');

const sample = [
  { amount: 2500.5, type: 'credit', description: 'Salary' },
  { amount: 120.75, type: 'debit', description: 'Groceries' },
  { amount: 60, type: 'debit', description: 'Dinner' },
  { amount: 15.5, type: 'debit', description: 'Coffee' },
  { amount: 500, type: 'credit', description: 'Freelance' }
];

db.serialize(() => {
  const stmt = db.prepare('INSERT INTO transactions (amount, type, description) VALUES (?, ?, ?)');
  sample.forEach(t => stmt.run(t.amount, t.type, t.description));
  stmt.finalize((err) => {
    if (err) console.error('Error finalizing statement', err);
    else console.log('Seed completed.');
    db.close();
  });
});
