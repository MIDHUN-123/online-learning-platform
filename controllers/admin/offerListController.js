const Offer = require('../../model/offerSchema');
const loadOfferPage = async(req,res)=>{
    try{
        const offers = await Offer.find();
        res.render('admin/offerList',{
            offers
        });
    }catch(err){
        console.log(err);
    }
}

module.exports={
    loadOfferPage
}