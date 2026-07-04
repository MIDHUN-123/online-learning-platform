const mongoose=require('mongoose');
const categorySchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
        unique:true
    },
    offerPercentage:{
        type:Number,
        required:true,
        default:0
    },
    isActive:{
        type:Boolean,
        default:true
    }
},{
    timestamps:true
})

module.exports=mongoose.model('Category',categorySchema);