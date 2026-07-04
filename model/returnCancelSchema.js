const mongoose=require('mongoose');
const returnCancelSchema=new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    orderId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Order',
        required:true
    },
    Type:{
        type:String,
        enum:['cancel','return'],
        required:true
    },
    reason:{
        type:String,
        required:true
    },
    status:{
        type:String,
        enum:['pending','approve','reject'],
        default:pending
    },
},{
    timestamps:true
});

module.exports=mongoose.model('ReturnAndCancel',returnCancelSchema);