const jwt=require('jsonwebtoken');
const verifytoken=(req,res,next)=>{
    try{
    const token=req.cookies.token;
    if(!token){
       return res.redirect('/login');
    }
    const decoded=jwt.verify(token,process.env.SECRET_KEY);
    req.user=decoded;
    next();
    }catch(err){
        return res.redirect('/login');
        
    }
}
module.exports=verifytoken;