const express=require('express');
const router=express.Router();
const {loadPaymentPage,
    createOrder,
    verifyPayment}=require('../controllers/paymentController');
const verifytoken = require('../middleware/authMiddleware');
router.get('/payment/:id',verifytoken,loadPaymentPage);
router.post('/create-order',verifytoken,createOrder);
router.post('/verify-payment',verifytoken,verifyPayment);
module.exports=router;