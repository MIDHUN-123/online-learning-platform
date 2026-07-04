const express=require('express');
const router=express.Router();
const payment=require('../../controllers/admin/paymentController');
router.get('/payments',payment.loadPaymentPage);

module.exports=router;