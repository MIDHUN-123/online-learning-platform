const express=require('express');
const router=express.Router();
const verifytoken=require('../middleware/authMiddleware');
const walletController=require('../controllers/walletController');
router.get('/wallet',verifytoken,walletController.loadWalletPage);

module.exports=router;