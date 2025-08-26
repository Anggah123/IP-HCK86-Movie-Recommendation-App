'use strict';
module.exports = {
  async up (queryInterface) {
    await queryInterface.bulkInsert('SavedMovies', [{
      userId: 1,
      tmdbId: 603,
      title: 'The Matrix',
      year: 1999,
      genre: 'Action',
      posterUrl: 'https://image.tmdb.org/t/p/w500/placeholder.jpg',
      note: 'contoh',
      createdAt: new Date(),
      updatedAt: new Date()
    }], {});
  },
  async down (queryInterface) {
    await queryInterface.bulkDelete('SavedMovies', null, {});
  }
};
