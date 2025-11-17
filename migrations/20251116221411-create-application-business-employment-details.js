'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('application_business_employment_details', {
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
      employerName: {
        type: Sequelize.STRING
      },
      natureBusiness: {
        type: Sequelize.STRING
      },
      yearsBusiness: {
        type: Sequelize.DECIMAL
      },
      employerStreet: {
        type: Sequelize.STRING
      },
      employerBrgy: {
        type: Sequelize.STRING
      },
      employerCity: {
        type: Sequelize.STRING
      },
      employerZip: {
        type: Sequelize.STRING
      },
      businessRegistered: {
        type: Sequelize.STRING
      },
      employmentStatus: {
        type: Sequelize.STRING
      },
      employmentOthersSpecify: {
        type: Sequelize.STRING
      },
      employmentEmail: {
        type: Sequelize.STRING
      },
      natureWork: {
        type: Sequelize.STRING
      },
      employmentTelFax: {
        type: Sequelize.STRING
      },
      rankPosition: {
        type: Sequelize.STRING
      },
      previousEmployerName: {
        type: Sequelize.STRING
      },
      previousEmployerTel: {
        type: Sequelize.STRING
      },
      previousServiceYears: {
        type: Sequelize.INTEGER
      },
      previousServiceMonths: {
        type: Sequelize.INTEGER
      },
      previousEmployerStreet: {
        type: Sequelize.STRING
      },
      previousEmployerBrgy: {
        type: Sequelize.STRING
      },
      previousEmployerCity: {
        type: Sequelize.STRING
      },
      previousEmployerZip: {
        type: Sequelize.STRING
      },
      previousRankPosition: {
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
    await queryInterface.dropTable('application_business_employment_details');
  }
};