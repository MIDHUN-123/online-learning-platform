const express=require('express');
const router=express.Router()
const addCourseController=require('../../controllers/admin/add-courseController');
router.get('/add-course',addCourseController.loadAddcoursePage);
router.post('/add-course',addCourseController.addCourse);

module.exports=router;