const bcrypt = require('bcryptjs');
const User = require('../models/User');

class AuthService {
  static async register(userData) {
    const hashedPassword = await bcrypt.hash(userData.password, 10);
    const newUser = await User.create({
      ...userData,
      password: hashedPassword,
      role: userData.role || 'USER',
    });
    return newUser;
  }

  static async login(email, password) {
    const user = await User.findByEmail(email);
    if (!user) throw new Error('User not found');

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) throw new Error('Invalid password');

    return user;
  }
}

module.exports = AuthService;
