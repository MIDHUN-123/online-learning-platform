const mongoose=require('mongoose');
const Razorpay = require('razorpay');
const paymentSchema=new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users"
    },
    course:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Course"
    },
    order: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Order"
},
    razorpay_order_id:String,
    razorpay_payment_id:String,
    razorpay_signature:String,
    amount:Number,
    status:{
        type:String,
        default:"Success"
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
});

module.exports=mongoose.model('Payment',paymentSchema);