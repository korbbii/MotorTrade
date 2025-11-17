'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('application_spouse_details', {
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
      spouseFirstName: {
        type: Sequelize.STRING
      },
      spouseMiddleName: {
        type: Sequelize.STRING
      },
      spouseLastName: {
        type: Sequelize.STRING
      },
      spouseNickname: {
        type: Sequelize.STRING
      },
      spouseMobile: {
        type: Sequelize.STRING
      },
      spouseNationality: {
        type: Sequelize.STRING
      },
      spouseAcrNo: {
        type: Sequelize.STRING
      },
      spouseAge: {
        type: Sequelize.INTEGER
      },
      spouseBirthdate: {
        type: Sequelize.DATE
      },
      spouseBirthplace: {
        type: Sequelize.STRING
      },
      spouseStreet: {
        type: Sequelize.STRING
      },
      spouseBrgy: {
        type: Sequelize.STRING
      },
      spouseCity: {
        type: Sequelize.STRING
      },
      spouseZip: {
        type: Sequelize.STRING
      },
      spouseTel: {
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
    await queryInterface.dropTable('application_spouse_details');
  }
};