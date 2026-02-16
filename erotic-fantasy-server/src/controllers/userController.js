const UserService = require('../services/userService');

const userController = {
  getAll: async (req, res) => {
    try {
      const users = await UserService.getAllUsers();
      res.json(users);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch users' });
    }
  },
};

module.exports = userController;
