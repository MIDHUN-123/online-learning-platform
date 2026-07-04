const Notification=require('../model/notificationSchema');
const User=require('../model/User');
const loadNotificationPage=async(req,res)=>{
    try{
        const userId=req.user.userId;
        await Notification.updateMany({
            userId:userId,
            isRead:false
        },
        {
            $set:{
                isRead:true
            }
        }
    );
        const notifications=await Notification.find({userId}).sort({createdAt:-1});
        res.render('User/notifications',{notifications})
    }catch(err){
        console.log(err);
        res.status(500).send("an error occured");
        
    }
}
module.exports={
    loadNotificationPage,
   
}