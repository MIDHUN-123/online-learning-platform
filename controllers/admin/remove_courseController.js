const Course=require('../../model/courseSchema');
const loadRemovePage=async(req,res)=>{
    try{
        const courses=await Course.find();
    res.render('admin/updateAndRemove',{courses});
    }catch(err){
        console.log(err);
        
    }
}

module.exports={
    loadRemovePage
}