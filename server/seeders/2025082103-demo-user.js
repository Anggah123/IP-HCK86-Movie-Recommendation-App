'use strict';
module.exports = {
  async up (queryInterface) {
    await queryInterface.bulkInsert('Users', [{
      name: 'Demo User',
      email: 'demo@example.com',
      googleId: 'demo-google-id',
      createdAt: new Date(),
      updatedAt: new Date()
    }], {});
  },
  async down (queryInterface) {
    await queryInterface.bulkDelete('Users', null, {});
  }
};
