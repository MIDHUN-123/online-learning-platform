const Book=require('../../model/bookSchema');
const loadProductLoading=async(req,res)=>{
    const product=await Book.find();
    res.render('Admin/productShowing',{product});
}

const loadEditProductPage=async(req,res)=>{
    try{
        const book=await Book.findById(req.params.id);
        res.render('Admin/editBookStock',{book});
    }catch(err){
        console.log(err);
        res.status(500).send('Please contact your network administrator');
        
    }
}

const updateStock=async(req,res)=>{
    try{
        const {stock}=req.body;
        await Book.findByIdAndUpdate(
            req.params.id,
            {
                stock:Number(stock)
            }
        );
        res.redirect('/admin/productShowing')
    }catch(err){
        console.log(err);
        res.status(500).send('Not updated');
        
    }
}

const loadEditBooks=async(req,res)=>{
    const book=await Book.findById(req.params.id);
    res.render('admin/EditBooks',{book})
}

const updateBook=async(req,res)=>{
    try{
        const{title,author,category,discription,price,image,stock}=req.body;
        await Book.findByIdAndUpdate(
            req.params.id,
            {
                title,
                author,
                category,
                discription,
                price,
                image,
                stock
            }
        )
        res.redirect('/admin/productShowing');
    }catch(err){
        console.log(err);
        
    }
}

const deleteBook=async(req,res)=>{
    await Book.findByIdAndDelete(req.params.id);
    res.redirect('/admin/productShowing');
}


module.exports={
    loadProductLoading,
    loadEditProductPage,
    updateStock,
    loadEditBooks,
    updateBook,
    deleteBook
}