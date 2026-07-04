let mongoose=require('mongoose');
let cartSchema=new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user',
        required:true,
        unique:true
    },
    courses:[
        {
            courseId:{
                type:mongoose.Schema.Types.ObjectId,
                ref:'Course',
                required:true
            },
            title:String,
            price:{
                type:Number,
                required:true
            },
            image:String
        }
    ],
    totalAmount:{
        type:Number,
        default:0
    }
});

module.exports=mongoose.model('cart',cartSchema);
