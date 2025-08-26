'use strict';
module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    name: DataTypes.STRING,
    email: { type: DataTypes.STRING, unique: true },
    googleId: { type: DataTypes.STRING, unique: true }
  }, {});
  User.associate = function(models) {
    User.hasMany(models.SavedMovie, { foreignKey: 'userId' });
  };
  return User;
};
