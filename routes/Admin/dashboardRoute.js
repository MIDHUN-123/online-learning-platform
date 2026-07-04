const express=require('express');
const dashboard=require('../../controllers/admin/dashboardController');
const router=express.Router();
router.get('/dashboard',dashboard.loadAdminDashboard);
router.get('/download-monthly-report/:month',dashboard.downloadMonthlyReport);
router.get('/refunds',dashboard.loadRefundPage);
module.exports=router;