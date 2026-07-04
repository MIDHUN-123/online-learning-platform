const express=require('express');
const router=express.Router();
const {loadVideoPage}=require('../controllers/videoController');
const verifytoken = require('../middleware/authMiddleware');

router.get('/videoPage/:id',verifytoken,loadVideoPage);

module.exports=router;