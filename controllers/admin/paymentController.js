const Payments=require('../../model/paymentSchema');
const loadPaymentPage=async(req,res)=>{
    try{
    const payments=await Payments.find().populate('user').populate('course');
    console.log(payments);
    res.render('Admin/payments',{payments});
    }catch(err){
        console.log(err);
        res.status(500).send("This page not open this time . Please contact your admistrator");
        
    }
}
module.exports={
    loadPaymentPage
}