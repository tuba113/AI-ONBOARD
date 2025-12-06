// backend/db/db.js
const Database = require('better-sqlite3');
const db = new Database('database.sqlite');

function init() {
  db.exec(`CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT, assignee TEXT, created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );`);
  db.exec(`CREATE TABLE IF NOT EXISTS meetings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT, when_time TEXT, created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );`);
}
init();

function insertTask(title, assignee) {
  const stmt = db.prepare('INSERT INTO tasks (title, assignee) VALUES (?, ?)');
  return stmt.run(title, assignee);
}
function getTasks() {
  return db.prepare('SELECT * FROM tasks ORDER BY created_at DESC').all();
}
function insertMeeting(title, when_time) {
  const stmt = db.prepare('INSERT INTO meetings (title, when_time) VALUES (?, ?)');
  return stmt.run(title, when_time);
}
function getMeetings() {
  return db.prepare('SELECT * FROM meetings ORDER BY created_at DESC').all();
}

module.exports = { insertTask, getTasks, insertMeeting, getMeetings };
