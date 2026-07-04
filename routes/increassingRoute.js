const express=require('express');
const router=express.Router();
const incressController=require('../controllers/increassQuantityController');
const verifyToken=require('../middleware/authMiddleware');
router.get('/cart/increase/:id',verifyToken,incressController.increassQuantity);
router.get('/cart/decrease/:id',verifyToken,incressController.decreassQuatity);

module.exports=router;