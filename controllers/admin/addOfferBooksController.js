
const Book=require('../../model/bookSchema');
loadBookofferPage=async(req,res)=>{
    res.render('Admin/addOfferBook');
}

storeOfferData=async(req,res)=>{
    try{
    const {title,description,category,discount,expiry}=req.body;
    if(!title || !description || !category || !discount || !expiry){
        res.status(500).send('Filed are missing');
    }
    const data=new Offer({
        title,
        description,
        category,
        discount,
        expiry
    });
    await data.save();

    //offer adding 

    

    res.redirect('/admin/add-offers-books');
}catch(err){
    console.log(err);
    res.status(500).send('An error occured . data will not added');
    
}
}



module.exports={
    loadBookofferPage,
    storeOfferData
}