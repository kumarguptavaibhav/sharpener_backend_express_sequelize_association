const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("associationtestdb", "root", "Vkg2005@", {
  host: "localhost",
  dialect: "mysql",
  port: 3306,
});

(async () => {
  try {
    await sequelize.authenticate();
    console.log("Connection has been established successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
})();

module.exports = sequelize;

// const mysql = require("mysql2");
// const connection = mysql.createConnection({
//   host: "localhost",
//   user: "root",
//   password: "Vkg2005@",
//   database: "testdb",
// });
// connection.connect((err) => {
//   if (err) {
//     console.log("Connection Error: ", err);
//     return;
//   }
//   console.log("Connection has been created");
// });

// module.exports = connection;
