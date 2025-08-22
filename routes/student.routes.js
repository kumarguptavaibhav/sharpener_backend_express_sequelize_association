const express = require("express");
const router = express.Router();
const controller = require("../controllers/student.controllers");

router.post("/", controller.createStudent);
router.get("/", controller.getStudent);
router.get("/:id", controller.getStudentById);
router.put("/:id", controller.updateStudent);
router.delete("/:id", controller.deleteStudent);

router.post("/createWithCard", controller.createStudentIdentity);
router.post("/createWithDepartment", controller.createStudentwithDepartment);

module.exports = router;
