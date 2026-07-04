const mongoose=require('mongoose');
const offerSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    category:{
        type:String,
        enum:['Coding','Non-Coding'],
        required:true
    },
    discount:{
        type:Number,
        required:true,
    },
    expiry:{
        type:Date,
        required:true
    }

})
module.exports=mongoose.model('offer',offerSchema);