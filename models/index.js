const Students = require("./student.models");
const IdentityCards = require("./identitycard.models");
const Departments = require("./department.models");

//one to one
Students.hasOne(IdentityCards);
IdentityCards.belongsTo(Students);

//one to many
Departments.hasMany(Students);
Students.belongsTo(Departments);

module.exports = { Students, IdentityCards, Departments };
