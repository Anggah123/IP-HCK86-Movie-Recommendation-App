'use strict';
module.exports = (sequelize, DataTypes) => {
  const SavedMovie = sequelize.define('SavedMovie', {
    userId: DataTypes.INTEGER,
    tmdbId: DataTypes.INTEGER,
    title: DataTypes.STRING,
    year: DataTypes.INTEGER,
    genre: DataTypes.STRING,
    posterUrl: DataTypes.STRING,
    note: DataTypes.TEXT
  }, {});
  SavedMovie.associate = function(models) {
    SavedMovie.belongsTo(models.User, { foreignKey: 'userId' });
  };
  return SavedMovie;
};
