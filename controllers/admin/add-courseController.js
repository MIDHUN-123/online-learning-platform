const Course=require('../../model/courseSchema.js');
const loadAddcoursePage=async(req,res)=>{
res.render('Admin/add_course');
}
const addCourse=async(req,res)=>{
    const{title,description,price,video,image}=req.body;
    const add=await new Course({
        title,
        description,
        price,
        video,
        image
    });
    await add.save();
    return res.redirect('/admin/dashboard');
}
module.exports=({
    loadAddcoursePage,
    addCourse
})