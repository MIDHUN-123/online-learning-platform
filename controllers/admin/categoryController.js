const Category=require('../../model/categorySchema');
const Book=require('../../model/bookSchema');
const loadCategoryPage=async(req,res)=>{
    try{
        const categories=await Category.find();
        res.render('Admin/categoryList',{categories})
    }catch(err){
        console.log(err);
        res.status(500).send('Something went wrong');
        
    }
}

const updateOffer=async(req,res)=>{
    try{
        const {offerPercentage}=req.body;
        const category=await Category.findByIdAndUpdate(
            req.params.id,
            {
                offerPercentage:offerPercentage
            },
            {new:true}
        );
        await Book.updateMany(
            {
                category:category.name
            },
            {
                offerPercentage:offerPercentage
            }
        );
        res.redirect('/admin/categories');
    }catch(err){
        console.log(err);
        res.status(500).send("An error found your System",err);
        
    }
}

module.exports={
    loadCategoryPage,
    updateOffer
}