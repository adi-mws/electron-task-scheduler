// db.js
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

// DB file inside app directory
const dbPath = path.join(__dirname, "scheduler.db");
const db = new sqlite3.Database(dbPath);

// Create table if not exists
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS schedules (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      task TEXT,
      runAt TEXT,
      status TEXT
    )
  `);
});

module.exports = db;
