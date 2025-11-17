'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('application_referral_info', {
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
      name: {
        type: Sequelize.STRING
      },
      dealer: {
        type: Sequelize.STRING
      },
      dealerCode: {
        type: Sequelize.STRING
      },
      dateTime: {
        type: Sequelize.DATE
      },
      borrowerType: {
        type: Sequelize.STRING
      },
      loanPurpose: {
        type: Sequelize.STRING
      },
      loanType: {
        type: Sequelize.STRING
      },
      loanAmount: {
        type: Sequelize.DECIMAL
      },
      term: {
        type: Sequelize.INTEGER
      },
      downpayment: {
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
    await queryInterface.dropTable('application_referral_info');
  }
};