const Notification=require('../model/notificationSchema');
const notificationCount=async(req,res,next)=>{
try{
    if(req.user){
        const count=await Notification.countDocuments({
            userId:req.user.userId,
            isRead:false
        });
        res.locals.notificationCount=count;
    }
    next();
}catch(err){
    console.log(err);
    next();
    
}
}

module.exports=
    notificationCount

