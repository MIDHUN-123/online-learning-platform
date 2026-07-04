const express=require('express');
const router=express.Router();
const bookController=require('../../controllers/admin/bookOrderController');
router.get('/bookOrders',bookController.loadOrderPage);

module.exports=router;