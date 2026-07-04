const Coupon=require('../../model/couponSchema');

const loadCouponpage=async(req,res)=>{
    res.render('Admin/coupon');

}

const createCoupon=async(req,res)=>{
    const{code,discountPercentage,minPurchase,maxDiscount,expiryDate,isActive}=req.body;
    
    const isexists=await Coupon.findOne({code:code.toUpperCase()});
    if(isexists){
        return res.status(400).json({
            success:true,
            message:"Coupon already exists"
        })
    }
    const newCoupon=new Coupon({
        code:code.toUpperCase(),
        discountPercentage,
        minPurchase,
        maxDiscount,
        expiryDate,
        isActive
    })
    await newCoupon.save();
    res.redirect('/admin/coupons');
}

const loadCoupon=async(req,res)=>{
    const coupons=await Coupon.find().sort({createdAt:-1});
    res.render('Admin/couponList',{coupons});
}

//edit coupon

const updateCoupon=async(req,res)=>{
    try{
        await Coupon.findByIdAndUpdate(
            req.params.id,
            req.body
        )
        res.redirect('/admin/couponList');
    }catch(err){
        console.log(err);
        
    }
}

const deleteCoupon=async(req,res)=>{
    await Coupon.findByIdAndDelete(req.params.id);
    res.redirect('/admin/couponList');
}

module.exports={
    loadCouponpage,
    createCoupon,
    loadCoupon,
    updateCoupon,
    deleteCoupon
}