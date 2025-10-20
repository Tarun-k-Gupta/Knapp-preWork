const db = require('../config/db');

// basic filtering support: type, min, max, limit, offset, q (search description)
exports.getTransactions = (req, res, next) => {
  try {
    const { type, min, max, limit = 100, offset = 0, q } = req.query;
    const conditions = [];
    const params = [];

    if (type) {
      conditions.push('type = ?');
      params.push(type);
    }
    if (min) {
      conditions.push('amount >= ?');
      params.push(Number(min));
    }
    if (max) {
      conditions.push('amount <= ?');
      params.push(Number(max));
    }
    if (q) {
      conditions.push('description LIKE ?');
      params.push('%' + q + '%');
    }

    let sql = 'SELECT * FROM transactions';
    if (conditions.length) sql += ' WHERE ' + conditions.join(' AND ');
    sql += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(Number(limit));
    params.push(Number(offset));

    console.log('SQL Query', { sql, params });

    db.all(sql, params, (err, rows) => {
      if (err) {
        console.error('DB error fetching transactions', { error: err.message });
        return next(err);
      }
      res.json({ data: rows, count: rows.length });
    });
  } catch (err) {
    next(err);
  }
};
