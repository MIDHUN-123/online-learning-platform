const User=require('../model/User');
const increassQuantity=async(req,res)=>{
    try{
        const userId=req.user.userId;
        const user=await User.findById(userId);
        const item=user.cart.find(
            item=>item._id.toString()===req.params.id
        );
        if(item){
            item.quantity+=1;
        }
        await user.save();
        res.redirect('/cart');

    }catch(err){
        console.log(err);
        res.status(500).send("Increassing failed");
        
    }
}

//Decreassing

const decreassQuatity=async(req,res)=>{
    try{
    const userId=req.user.userId;
    const user=await User.findById(userId);
    const item=user.cart.find(
        item=>item._id.toString()===req.params.id
    );
    if(item && item.quantity > 1){
        item.quantity-=1;
    }
    await user.save();
    res.redirect('/cart');
}catch(err){
    console.log(err);
    res.status(500).send('Decreassing some error found');
    
}
}
module.exports={
    increassQuantity,
    decreassQuatity
}