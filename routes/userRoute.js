const express=require('express');
const router=express.Router();
const verifytoken=require('../middleware/authMiddleware');
const userController=require('../controllers/userPageController');
router.get('/user',verifytoken,userController.loadUserPage);
router.get('/editUser',verifytoken,userController.loadEditUser);
router.get('/changePassword',verifytoken,userController.loadChangepasswordPage);
router.post('/update-profile',verifytoken,userController.updateProfile);
router.post('/change-password',verifytoken,userController.changePassword);
router.get('/download-invoice/:id',verifytoken,userController.downloadInvoice);

module.exports=router;