const Course=require('../../model/courseSchema');
const loadRemovePage=async(req,res)=>{
    try{
        const courses=await Course.find();
    res.render('Admin/updateAndRemove',{courses});
    }catch(err){
        console.log(err);
        
    }
}

module.exports={
    loadRemovePage
}