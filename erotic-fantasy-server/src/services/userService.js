const User = require('../models/User');

class UserService {
  static async getAllUsers() {
    const query = 'SELECT id, email, name, role FROM "User"';
    const result = await db.query(query);
    return result.rows;
  }
}

module.exports = UserService;
