const { DataTypes } = require("sequelize");
const sequelize = require("../utils/sqlConnection");

const StudentsCourses = sequelize.define("StudentsCourses", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
  },
});

module.exports = StudentsCourses;
