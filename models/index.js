const Students = require("./student.models");
const IdentityCards = require("./identitycard.models");
const Departments = require("./department.models");
const Courses = require("./course.models");
const StudentsCourses = require("./student.courses.models");

//one to one
Students.hasOne(IdentityCards);
IdentityCards.belongsTo(Students);

//one to many
Departments.hasMany(Students);
Students.belongsTo(Departments);

//many to many
Students.belongsToMany(Courses, { through: StudentsCourses });
Courses.belongsToMany(Students, { through: StudentsCourses });

module.exports = {
  Students,
  IdentityCards,
  Departments,
  Courses,
  StudentsCourses,
};
