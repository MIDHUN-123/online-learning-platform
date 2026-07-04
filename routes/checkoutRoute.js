const checkoutController=require('../controllers/checkoutController');
const express=require('express');
const verifyToken=require('../middleware/authMiddleware');
const router=express.Router();
router.get('/checkout',verifyToken,checkoutController.loadCheckoutPage);
router.post('/checkout',verifyToken,checkoutController.placeOrder);
router.post('/payment/verify',verifyToken,checkoutController.verifyPayment);
router.post('/apply-coupon',verifyToken,checkoutController.applyCoupon);

module.exports=router;