const express=require('express');
const router=express.Router();
const loadDashboardPage=require('../controllers/dashboardController');
const verifytoken=require('../middleware/authMiddleware');
router.get('/Dashboard',verifytoken,loadDashboardPage);

module.exports=router;