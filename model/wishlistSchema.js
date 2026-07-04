const mongoose=require('mongoose');
const wishlistSchema=new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'users',
        required:true
    },
    items:[{
        itemId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:'Book',
            required:true
        },
        itemType:{
            type:String,
            default:'Book'
        },
        addedAt:{
            type:Date,
            default:Date.now
        }
    }]
},{
    timestamps:true
})

module.exports=mongoose.model('wishlist',wishlistSchema);