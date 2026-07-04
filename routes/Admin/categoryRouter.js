const express=require('express');
const categoryController=require('../../controllers/admin/categoryController');
const router=express.Router();
router.get('/categories',categoryController.loadCategoryPage);
router.post('/update-offer/:id',categoryController.updateOffer);

module.exports=router;