const express = require("express");
const router = express.Router();
const controller = require("../controllers/courses.controllers");

router.post("/", controller.createCourse);
router.post("/addStudentCourses", controller.addStudentToCourses);

module.exports = router;
