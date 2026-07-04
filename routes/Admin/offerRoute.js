const express=require('express');
const router=express.Router();
const offerCotroller=require('../../controllers/admin/offerCOntroller');
router.get('/add-offers',offerCotroller.loadOfferPage);
router.post('/add-offers',offerCotroller.OfferAdd);
module.exports=router;