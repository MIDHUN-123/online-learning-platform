const express=require('express');
const router=express.Router();
const notificationController=require('../controllers/notificationController');
const verifytoken=require('../middleware/authMiddleware');
router.get('/notifications',verifytoken,notificationController.loadNotificationPage);



module.exports=router;