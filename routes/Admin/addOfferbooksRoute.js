const AddOfferBooks=require('../../controllers/admin/addOfferBooksController');
const express=require('express');
const router=express.Router();
router.get('/add-offers-books',AddOfferBooks.loadBookofferPage);
router.post('/add-offer',AddOfferBooks.storeOfferData);
module.exports=router;