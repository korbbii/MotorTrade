'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('application_monthly_income_computation', {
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
      sourceOfFund: {
        type: Sequelize.STRING
      },
      incomeOthersSpecify: {
        type: Sequelize.STRING
      },
      salary: {
        type: Sequelize.DECIMAL
      },
      businessIncome: {
        type: Sequelize.DECIMAL
      },
      otherIncome: {
        type: Sequelize.DECIMAL
      },
      grossIncome: {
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
    await queryInterface.dropTable('application_monthly_income_computation');
  }
};