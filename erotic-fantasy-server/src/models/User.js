const db = require('../config/database');

class User {
  static async create(userData) {
    const query = `
      INSERT INTO "User" (email, password, name, role)
      VALUES ($1, $2, $3, $4)
      RETURNING id, email, name, role, "createdAt", "updatedAt"
    `;
    const values = [userData.email, userData.password, userData.name, userData.role];
    const result = await db.query(query, values);
    return result.rows[0];
  }

  static async findByEmail(email) {
    const query = 'SELECT * FROM "User" WHERE email = $1';
    const result = await db.query(query, [email]);
    return result.rows[0];
  }

  static async findById(id) {
    const query = 'SELECT id, email, name, role FROM "User" WHERE id = $1';
    const result = await db.query(query, [id]);
    return result.rows[0];
  }
}

module.exports = User;
