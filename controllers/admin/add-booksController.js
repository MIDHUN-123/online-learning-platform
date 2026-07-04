const Books=require('../../model/bookSchema');
const loadBookPage=async (req,res)=>{
    res.render('admin/add_books');
}

const addBooks=async(req,res)=>{
    try{
    const{category,title,description,price,author,image,stock}=req.body;
    const Exists=await Books.findOne({title});
    if(Exists){
        return res.send("Course already exists");
    }
    const addBooks=new Books({
        title,
        description,
        price,
        author,
        category,
        image,
        stock
    });
    addBooks.save();
    res.redirect('/admin/add_books');
}catch(err){
    console.log(err);
    res.status(500).send("Data will not added");
    
}
}

module.exports={
    loadBookPage,
    addBooks
}