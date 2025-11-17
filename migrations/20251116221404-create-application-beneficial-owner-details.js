'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('application_beneficial_owner_details', {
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
      branchUnit: {
        type: Sequelize.STRING
      },
      accountName: {
        type: Sequelize.STRING
      },
      accountNo: {
        type: Sequelize.STRING
      },
      cifNo: {
        type: Sequelize.STRING
      },
      beneficiaryName: {
        type: Sequelize.STRING
      },
      beneficiaryAddress: {
        type: Sequelize.STRING
      },
      beneficiaryBirth: {
        type: Sequelize.DATE
      },
      beneficiaryBirthplace: {
        type: Sequelize.STRING
      },
      beneficiaryContact: {
        type: Sequelize.STRING
      },
      beneficiaryNationality: {
        type: Sequelize.STRING
      },
      beneficiaryOwnership: {
        type: Sequelize.DECIMAL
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
    await queryInterface.dropTable('application_beneficial_owner_details');
  }
};