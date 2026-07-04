const express=require('express');
const verifyToken=require('../middleware/authMiddleware');
const router=express.Router();
const cart=require('../controllers/cartController');
router.get('/cart',verifyToken,cart.loadCartPage);
router.get('/add_cart/:id/:type',verifyToken,cart.addToCart);
router.get('/cart/remove/:id',verifyToken,cart.removeCart);



module.exports=router;