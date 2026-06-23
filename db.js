const fs = require('fs');
const path = require('path');
const DB_FILE = path.join(__dirname, 'db.json');

// Initialize database file if it doesn't exist
if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, JSON.stringify({ users: [], history: [] }, null, 2));
}

function readData() {
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    return { users: [], history: [] };
  }
}

function writeData(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

const db = {
  // Users Database Operations
  createUser(name, username, password) {
    const data = readData();
    const normalizedUsername = username.trim().toLowerCase();
    
    // Check if user already exists
    if (data.users.some(u => u.username === normalizedUsername)) {
      return { error: 'Username already taken' };
    }
    
    const newUser = {
      id: Date.now().toString(),
      name: name.trim(),
      username: normalizedUsername,
      password: password.trim()
    };
    
    data.users.push(newUser);
    writeData(data);
    
    return { 
      success: true, 
      user: { id: newUser.id, name: newUser.name, username: newUser.username } 
    };
  },

  authenticateUser(username, password) {
    const data = readData();
    const normalizedUsername = username.trim().toLowerCase();
    const normalizedPassword = password.trim();
    
    const user = data.users.find(u => u.username === normalizedUsername && u.password === normalizedPassword);
    if (!user) return null;
    
    return { id: user.id, name: user.name, username: user.username };
  },

  // History Database Operations
  saveRecord(userId, record) {
    const data = readData();
    const newRecord = {
      id: Date.now().toString(),
      userId,
      timestamp: new Date().toISOString(),
      ...record
    };
    
    data.history.push(newRecord);
    writeData(data);
    
    return newRecord;
  },

  getHistory(userId) {
    const data = readData();
    return data.history
      .filter(r => r.userId === userId)
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  }
};

module.exports = db;
