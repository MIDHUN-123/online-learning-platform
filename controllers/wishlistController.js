const Wishlist=require('../model/wishlistSchema');
const addToWishList=async(req,res)=>{
    try{
        const userId=req.user.userId;
        const itemId=req.params.id;
        let wishlist=await Wishlist.findOne({userId});
        if(!wishlist){
            wishlist=new Wishlist({
                userId,
                items:[]
            })
        }
        const alreadyExists=wishlist.items.some(
            item=>item.itemId.toString()===itemId
        );
        if(alreadyExists){
            
            return res.redirect('/wishlist');
        }
        if(!alreadyExists){
            wishlist.items.push({
                itemId,
                itemType:'Book'
            })
            await wishlist.save();
        }
        
        res.redirect('/wishlist');
        
    }catch(err){
        console.log(err);
        
    }
}

const LoadWishlistPage=async(req,res)=>{
    try{
        const userId=req.user.userId;
        const wishlist=await Wishlist.findOne({userId}).populate('items.itemId')
        res.render('User/wishlist',{wishlist})
    }catch(err){
        console.log(err);
        
    }
}

const removeWishlistItem=async(req,res)=>{
    const userId=req.user.userId;
    const itemId=req.params.id;
    await Wishlist.findOneAndUpdate(
        {userId},
        {
            $pull:{
                items:{
                    itemId:itemId
                }
            }
        }
    );
    res.redirect('/wishlist')
}

module.exports={
    addToWishList,
    LoadWishlistPage,
    removeWishlistItem
}