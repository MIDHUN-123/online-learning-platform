const User=require('../model/User');
const Notification=require('../model/notificationSchema');
const loadDashboardPage=async (req,res)=>{
    try{
        const userId=req.user.userId;
        const user=await User.findById(userId).populate('courses');
        const notificationCount = await Notification.countDocuments({
        userId: req.user.userId,
        isRead: false
    });
        res.render('User/dashboard',{ user,notificationCount });
        

    }catch(err){
        console.log(err);
    }

}
module.exports=loadDashboardPage;