// Simulated database module
const users = {
  '1': { id: 1, name: 'Alice' },
  '2': { id: 2, name: 'Bob' },
};

module.exports = {
  getUser: (id) => users[id] || null,
};
