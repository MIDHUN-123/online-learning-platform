const express=require('express');
const router=express.Router();
const verifyToken=require('../middleware/authMiddleware');
const orderController=require('../controllers/orderController');
router.get('/orders',verifyToken,orderController.loadOrderPage);
router.post('/cancel-order/:id',verifyToken,orderController.cancelOrder);
router.post('/update-order-status/:id',verifyToken,orderController.updateOrderStatus);
router.post('/return-order/:id',verifyToken,orderController.returnOrder);
module.exports=router;