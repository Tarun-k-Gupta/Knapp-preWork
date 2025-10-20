const express = require('express');
const transactionsRoute = require('./routes/transactions');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(express.json());

app.get('/', (req, res) => res.send('Transactions API is up'));

app.use('/transactions', transactionsRoute);

// 404
app.use((req, res, next) => {
  res.status(404).json({ error: 'Not Found' });
});

// error handler
app.use(errorHandler);

module.exports = app;
