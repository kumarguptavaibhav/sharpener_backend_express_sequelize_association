const { DataTypes } = require("sequelize");
const sequelize = require("../utils/sqlConnection");

const Courses = sequelize.define("Courses", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
  },
  course_name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
});

module.exports = Courses;
