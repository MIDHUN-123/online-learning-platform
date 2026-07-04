const express=require('express');
const verifyOtpController=require('../controllers/VerifyOtpController');
const router=express.Router();
router.post('/verifyOtp',verifyOtpController.verifyOtp);
router.get('/resendOtp',verifyOtpController.resendOtp);

module.exports=router;