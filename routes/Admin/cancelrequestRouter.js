const express=require('express');
const cancelController=require('../../controllers/admin/cancelationController');
const router=express.Router();
router.get('/cancel-requests',cancelController.loadCancelRequest);
router.post('/approve-refund/:id',cancelController.approveRefund);
router.post('/approve-return/:id',cancelController.approveReturn);
module.exports=router;