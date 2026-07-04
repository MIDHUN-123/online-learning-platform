const express=require('express');
const couponController=require('../../controllers/admin/couponController');
const router=express.Router();
router.get('/coupons',couponController.loadCouponpage);
router.post('/create-coupon',couponController.createCoupon);
router.get('/couponList',couponController.loadCoupon);
router.post('/update-coupon/:id',couponController.updateCoupon);
router.get('/delete-coupon/:id',couponController.deleteCoupon);
module.exports=router;