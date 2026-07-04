const Offer=require('../../model/offerSchema');
const Course=require('../../model/courseSchema');
let loadOfferPage=async(req,res)=>{
    res.render('admin/offer');
}

const OfferAdd=async(req,res)=>{
    try{
    const{
        title,
        description,
        discount,
        expiry
    }=req.body;
    await Offer.deleteMany({});
    const offer=await Offer({
        title,
        description,
        discount,
        expiry
    });
    await offer.save();
    res.redirect('/admin/add-offers');
}catch(err){
    console.log(err);
    res.status(500).send("Offer not added . Please contact the Admistrator");
    
}
}

module.exports={
    loadOfferPage,
    OfferAdd
}