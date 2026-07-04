const transporter = require('../config/nodemailer');
const User=require('../model/User');

const verifyOtp=async(req,res)=>{
    try{
    const{email,otp}=req.body;
    const user=await User.findOne({email});
    if(!user){
        return res.render('User/verifyOtp',{
            email,
            message:"User not found"
        })
    }
    if(user.otp!==otp){
        return res.render('User/verifyOtp',{
            email,
            message:'Invalid otp'
        })
    }
    if(user.otpExpiry<Date.now()){
        return res.render('User/verifyOtp',{
            email,
            message:'otp expired'
        })
    }
    user.isVerified=true,
    user.otp=null,
    user.otpExpiry=null
    await user.save();
        return res.redirect('/login');
    }catch(err){
        console.log(err);
        res.status(500).send('otp verification failed');
        
    }
}

const resendOtp=async(req,res)=>{
try{
const {email}=req.query;
const user=await User.findOne({email});
if(!user){
    return res.send('User not found');
}
const otp=Math.floor(
    100000 + Math.random()*900000
).toString();
user.otp=otp;
user.otpExpiry=Date.now() +5 * 60 * 1000;
await user.save();
await transporter.sendMail({
    from:process.env.EMAIL_USER,
    to:email,
    subject:'resend otp verification',
    html:`
    <h2>Welcome to LearnHub</h2>
    <h2>Otp verification</h2>
    <p>Your New Otp Is :</p>
    <h1>${otp}</h1>
    <p> this otp expires in 5 minutes</p>
    `
})
res.render('User/verifyOtp',{
    email,
    message:'New Otp Verified Sucessfully.'
});
}catch(err){
    console.log(err);
    res.status(500).send('Resent otp not send');
    
}
}

module.exports={
    verifyOtp,
    resendOtp
}