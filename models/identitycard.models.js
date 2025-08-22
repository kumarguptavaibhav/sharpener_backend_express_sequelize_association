const { DataTypes } = require("sequelize");
const sequelize = require("../utils/sqlConnection");

const IdentityCards = sequelize.define("IdentityCards", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
  },
  cardNo: {
    type: DataTypes.INTEGER,
    allowNull: false,
    unique: true,
  },
});

module.exports = IdentityCards;
