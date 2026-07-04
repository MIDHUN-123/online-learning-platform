const Course=require('../model/courseSchema');
const User=require('../model/User')
const loadVideoPage=async(req,res)=>{
    try{
   const courseId=req.params.id;
   const userId=req.user.userId;
    const course=await Course.findById(courseId);
        const user=await User.findById(userId).populate('courses');
        res.render('User/playVideo',{
            course,
            user
        });
}catch(err){
    console.log(err);
}
}
module.exports={
    loadVideoPage
}