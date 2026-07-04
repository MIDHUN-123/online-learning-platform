const express=require('express');
const wishlistController=require('../controllers/wishlistController');
const verifytoken=require('../middleware/authMiddleware');
const router=express.Router();
router.post('/wishlist/add/:id',verifytoken,wishlistController.addToWishList);
router.get('/wishlist',verifytoken,wishlistController.LoadWishlistPage);
router.get('/wishlist/remove/:id',verifytoken,wishlistController.removeWishlistItem);

module.exports=router;