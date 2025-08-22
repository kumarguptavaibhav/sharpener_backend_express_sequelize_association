const express = require("express");
const db = require("./utils/sqlConnection");
const port = 3000;
const app = express();
const studentRoute = require("./routes/student.routes");
const coursesRoutes = require("./routes/courses.routes");
require("./models");
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello from server");
});

app.use("/students", studentRoute);
app.use("/courses", coursesRoutes);

db.sync({ alter: true })
  .then(() => {
    app.listen(port, () => {
      console.log(`Server is running on ${port}`);
    });
  })
  .catch((err) => {
    console.log("Sync err: ", err);
  });
