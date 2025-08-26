'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('SavedMovies', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      userId: { type: Sequelize.INTEGER, references: { model: 'Users', key: 'id' }, onDelete: 'CASCADE' },
      tmdbId: Sequelize.INTEGER,
      title: Sequelize.STRING,
      year: Sequelize.INTEGER,
      genre: Sequelize.STRING,
      posterUrl: Sequelize.STRING,
      note: Sequelize.TEXT,
      createdAt: { allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') },
      updatedAt: { allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') }
    });
    await queryInterface.addConstraint('SavedMovies', {
      fields: ['userId','tmdbId'],
      type: 'unique',
      name: 'unique_user_tmdb'
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('SavedMovies');
  }
};
