const express=require('express');
const router=express.Router();
const loadRemovePage=require('../../controllers/admin/remove_courseController');
router.get('/updateAndRemove',loadRemovePage.loadRemovePage);
module.exports=router;