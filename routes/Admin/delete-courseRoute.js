const express=require('express');
const router=express.Router();
const deleteCourse=require('../../controllers/admin/delete-courseController');
router.get('/delete-course/:id',deleteCourse.deleteCourse);
router.get('/edit-course/:id',deleteCourse.editcourse);
router.post('/update-course/:id',deleteCourse.updateCourse);
module.exports=router;