const Course=require('../../model/courseSchema');
const deleteCourse=async(req,res)=>{
    try{
    let id=req.params.id;
    await Course.findByIdAndDelete(id);
    res.redirect('/admin/updateAndRemove');
    }catch(err){
        console.log(err);
        res.status(500).send('Delete failed');
    }
}

//Edit-Courses

const editcourse=async(req,res)=>{
try{
    const id=req.params.id;
    
    const course=await Course.findById(id);
    res.render('admin/edit',{
        course
    });

}catch(err){
    console.log(err);
    res.status(500).send('Edit failed');
    
}
}

//Update The course
const updateCourse=async(req,res)=>{
    try{
        const id=req.params.id;
        const{
            title,
            price,
            description
        }=req.body;
        await Course.findByIdAndUpdate(id,{
            title,
            price,
            description
        });
        res.redirect('/admin/updateAndRemove');

    }catch(err){
        console.log(err);
        res.status(500).send("Not Updated");
        
    }
}




module.exports={
    deleteCourse,
    editcourse,
    updateCourse
}