// routes/teacherRoutes.js
const express = require('express');
const { getAllTeachers, createTeacher, updateTeacher, deleteTeacher } = require('../controllers/teacherController');
const router = express.Router();

// Routes for teacher management
router.get('/', getAllTeachers);
router.post('/', createTeacher);
router.put('/:id', updateTeacher);
router.delete('/:id', deleteTeacher);

module.exports = router;
