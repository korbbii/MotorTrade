'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('application_personal_references', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      applicationId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'Applications',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      referenceName: {
        type: Sequelize.STRING
      },
      referenceStreet: {
        type: Sequelize.STRING
      },
      referenceBrgy: {
        type: Sequelize.STRING
      },
      referenceCity: {
        type: Sequelize.STRING
      },
      referenceProvince: {
        type: Sequelize.STRING
      },
      referenceZip: {
        type: Sequelize.STRING
      },
      referenceContact: {
        type: Sequelize.STRING
      },
      referenceRelationship: {
        type: Sequelize.STRING
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('application_personal_references');
  }
};