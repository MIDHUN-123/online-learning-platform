const express=require('express');
const router=express.Router();
const{loadHomePage}=require('../controllers/homeController');
router.get('/',loadHomePage);

module.exports=router;