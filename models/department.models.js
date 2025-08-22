const { DataTypes } = require("sequelize");
const sequelize = require("../utils/sqlConnection");

const Departments = sequelize.define("Departments", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
  },
  dep_name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
});

module.exports = Departments;
