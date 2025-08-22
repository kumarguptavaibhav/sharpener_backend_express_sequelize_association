const { where } = require("sequelize");
const Courses = require("../models/course.models");
const Students = require("../models/student.models");
const createCourse = async (req, res) => {
  try {
    const { course_name } = req.body;
    if (!course_name) {
      let err = new Error("Invalid Payload");
      err.statusCode = 400;
      throw err;
    }
    const result = await Courses.create({
      course_name: course_name,
    });
    res.status(200).json({ error: false, data: "Successfully created course" });
  } catch (error) {
    res
      .status(error.statusCode || 500)
      .json({ error: true, data: error.message });
  }
};

const addStudentToCourses = async (req, res) => {
  try {
    const { studentId, courseIds } = req.body;
    if (!studentId || !courseIds || !Array.isArray(courseIds)) {
      let err = new Error("Invalid Payload");
      err.statusCode = 400;
      throw err;
    }
    const student = await Students.findByPk(studentId);
    if (!student) {
      return res.status(404).json({ error: true, data: "Student not found" });
    }
    const courses = await Courses.findAll({
      where: {
        id: courseIds,
      },
    });
    if (courses.length === 0) {
      return res.status(404).json({ error: true, data: "Courses not found" });
    }
    await student.addCourses(courses);
    res
      .status(200)
      .json({ error: false, data: "Courses added to student successfully" });
  } catch (error) {
    res
      .status(error.statusCode || 500)
      .json({ error: true, data: error.message });
  }
};

module.exports = { createCourse, addStudentToCourses };
