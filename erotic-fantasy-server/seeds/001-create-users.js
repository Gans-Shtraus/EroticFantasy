const bcrypt = require('bcryptjs');

exports.seed = function(db, cb) {
  // Хешируем пароли
  bcrypt.hash('admin123', 10, (err, adminHash) => {
    if (err) return cb(err);

    bcrypt.hash('user123', 10, (err, userHash) => {
      if (err) return cb(err);

      // Вставляем пользователей
      db.runSql(
        `INSERT INTO "User" (email, password, name, role) VALUES
        ('admin@example.com', '${adminHash}', 'Admin User', 'ADMIN'),
        ('user@example.com', '${userHash}', 'Regular User', 'USER')`,
        (err) => {
          if (err) return cb(err);
          console.log('✅ Seed completed: 2 users created');
          cb();
        }
      );
    });
  });
};
