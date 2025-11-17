'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Repair extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Repair.belongsTo(models.Customer, {
        foreignKey: 'customerId',
        as: 'customer'
      });
      Repair.belongsTo(models.Motorcycle, {
        foreignKey: 'motorcycleId',
        as: 'motorcycle'
      });
      Repair.belongsTo(models.Part, {
        foreignKey: 'partId',
        as: 'part'
      });
    }
  }
  Repair.init({
    customerId: DataTypes.INTEGER,
    motorcycleId: DataTypes.INTEGER,
    partId: DataTypes.INTEGER,
    item: DataTypes.STRING,
    part_repaired: DataTypes.STRING,
    status: DataTypes.STRING,
    amount: DataTypes.DECIMAL,
    is_archive: DataTypes.BOOLEAN
  }, {
    sequelize,
    modelName: 'Repair',
  });
  return Repair;
};

