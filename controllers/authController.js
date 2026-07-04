const bcrypt=require('bcrypt');
const User=require('../model/User');
const jwt=require('jsonwebtoken');
const Notification=require('../model/notificationSchema');
const Wallet=require('../model/walletSchema');
const transporter=require('../config/nodemailer');
//View register page

const loadRegisterPage=(req,res)=>{
    res.render('User/register');
}

//Login page view

const loadLoginPage=(req,res)=>{
res.render('User/login');
}

//register user

const registerUser=async (req,res)=>{
    try{
    let {name,email,phone,password,confirmpassword}=req.body;
    if(!name || !email || !phone || !password){
        return res.render("Register",{message:"All Fields are Required"});
    }
    const emailRegex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRegex.test(email)){
        return res.render("Register",{message:"Please enter the emailFormat"});
    }
    const phoneRegex=/^[0-9]{10}$/;
    if(!phoneRegex.test(phone)){
        return res.render("Register",{message:"Must enter 10 digit "});
    }
    if(password.length<6){
        return res.render("Register",{message:"password must be 6 charactors"});
    }
    if(password !=confirmpassword){
        return res.render("Register",{message:"password didn't match"});
    }
    let existsEmail=await User.findOne({email});
    if(existsEmail){
        return res.send('User already Exists');
    }
    let hashpassword=await bcrypt.hash(password,10);
    const otp=Math.floor(
        100000 + Math.random()*900000
    ).toString();
    const newUser=new User({
        name,
        email,
        phone,
        password:hashpassword,
        otp,
        otpExpiry:Date.now() + 5 * 60 * 1000,
        isVerified:false
    });
    await newUser.save();
    await transporter.sendMail({
        from:process.env.EMAIL_USER,
        to:email,
        subject:"Email verification otp",
        html:`
        <h2>Welcome to Learn hub</h2>
        <p>Hello ${name},</p>
        <p>Your verification code :</p>
        <h1>${otp}</h1>
        <p>This otp valid for 5 minutes.</p>
        `
    });
    await Wallet.create({
        userId:newUser._id
    });
    await Notification.create({
        userId:newUser._id,
        title:"Welcome Notification",
        message:"Welcome to LearnHub . Please claim 30% coupon in first purchase at 1500 rupees. code:FIRST30",
        isRead:false
    });
    return res.render('User/verifyOtp',{
        email
    });
    
}catch(err){
    console.log(err);
    return res.status(500).send('Not Registered');
    
}
}

//login post

const loginUser=async(req,res)=>{
    try{
    let {email,password}=req.body;
    if(!email || !password){
        return res.render("Login",{message:"Please enter the details."});
    }
    const emailRegex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!email){
        return res.render("Login",{message:"Please enter the email"});
    }
    if(!emailRegex.test(email)){
        return res.render("Login",{message:"Please enter the email correctly"});
    }
    const emailMatch=await User.findOne({email});
    if(!emailMatch){
        return res.send("Email not match");
    }
    let checkPassword=await bcrypt.compare(password,emailMatch.password);
    if(!checkPassword){
       return res.send("password Didn't match");
    }
    let token=jwt.sign({
        userId:emailMatch._id,
        email:emailMatch.email
    },
    process.env.SECRET_KEY,
    {expiresIn:'1h'}
);
    res.cookie('token',token,{
        httpOnly:true,
        secure:false,
        maxAge:3600000
    });
        res.redirect('/dashboard');
}catch(err){
    console.log(err);
    return res.send("Login denied");
    
}
}

module.exports={
    loadRegisterPage,
    loadLoginPage,
    registerUser,
    loginUser
}