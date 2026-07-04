const express=require('express');
const router=express.Router();
const {loadCoursePage}=require('../controllers/courseController');
const verifytoken=require('../middleware/authMiddleware');
router.get('/courses',verifytoken,loadCoursePage);

module.exports=router;