'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('application_address_details', {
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
      presentStreet: {
        type: Sequelize.STRING
      },
      presentBrgy: {
        type: Sequelize.STRING
      },
      presentCity: {
        type: Sequelize.STRING
      },
      presentProvince: {
        type: Sequelize.STRING
      },
      presentZipCode: {
        type: Sequelize.STRING
      },
      residenceOwnership: {
        type: Sequelize.STRING
      },
      residenceOthersSpecify: {
        type: Sequelize.STRING
      },
      homeTelNo: {
        type: Sequelize.STRING
      },
      homeFaxNo: {
        type: Sequelize.STRING
      },
      lengthOfStayYears: {
        type: Sequelize.INTEGER
      },
      lengthOfStayMonths: {
        type: Sequelize.INTEGER
      },
      mobilePhone: {
        type: Sequelize.STRING
      },
      mobilePhoneType: {
        type: Sequelize.STRING
      },
      emailAddress: {
        type: Sequelize.STRING
      },
      permanentStreet: {
        type: Sequelize.STRING
      },
      permanentBrgy: {
        type: Sequelize.STRING
      },
      permanentCity: {
        type: Sequelize.STRING
      },
      permanentProvince: {
        type: Sequelize.STRING
      },
      permanentZipCode: {
        type: Sequelize.STRING
      },
      previousStreet: {
        type: Sequelize.STRING
      },
      previousBrgy: {
        type: Sequelize.STRING
      },
      previousCity: {
        type: Sequelize.STRING
      },
      previousProvince: {
        type: Sequelize.STRING
      },
      previousZipCode: {
        type: Sequelize.STRING
      },
      facebook: {
        type: Sequelize.STRING
      },
      instagram: {
        type: Sequelize.STRING
      },
      socialMediaOthers: {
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
    await queryInterface.dropTable('application_address_details');
  }
};