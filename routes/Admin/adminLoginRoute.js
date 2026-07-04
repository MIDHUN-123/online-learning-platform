const express=require('express');
const router=express.Router();
const adminController = require('../../controllers/admin/loginController');
router.get('/login',adminController.loadLoginPage);
router.post('/login',adminController.login);

module.exports=router;
