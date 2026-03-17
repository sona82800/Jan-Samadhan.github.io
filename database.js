const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'umi29052003',
  database: 'project'
});

db.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL:', err.stack);
    return;
  }
  console.log('Connected to MySQL as id', db.threadId);
});

module.exports = {
  addUser: (user, callback) => {
    const query = 'INSERT INTO users SET ?';
    db.query(query, user, (err, result) => {
      callback(err, result ? result.insertId : null);
    });
  },
  findUserByEmail: (email, callback) => {
    const query = 'SELECT * FROM users WHERE email = ?';
    db.query(query, [email], (err, results) => {
      callback(err, results ? results[0] : null);
    });
  }
};
