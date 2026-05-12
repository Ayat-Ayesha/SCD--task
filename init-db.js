const fs = require('fs');
const path = require('path');
const db = require('./db');

// Always point to the correct file name
const migration = fs.readFileSync(path.join(__dirname, 'migration.sql'), 'utf8');

db.exec(migration);

console.log("✅ Database initialized successfully");


