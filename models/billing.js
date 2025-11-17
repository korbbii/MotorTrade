'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Billing extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Billing.belongsTo(models.Application, {
        foreignKey: 'applicationId',
        as: 'application'
      });
    }
  }
  Billing.init({
    applicationId: DataTypes.INTEGER,
    is_archive: DataTypes.BOOLEAN
  }, {
    sequelize,
    modelName: 'Billing',
  });
  return Billing;
};

