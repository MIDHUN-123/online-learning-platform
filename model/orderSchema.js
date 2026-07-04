const mongoose=require('mongoose');
const nodemon = require('nodemon');
const orderSchema=new mongoose.Schema({
user:{
type:mongoose.Schema.Types.ObjectId,
ref:'users',
required:true
},

items:[{

itemId:{
type:mongoose.Schema.Types.ObjectId,
ref:'Book'

},

itemType:{
type:String,
required:true
},
quantity:{
    type:Number,
    required:true,
    default:1
},
couponcode:String,
couponDiscount:Number

}],

totalAmount:{
type:Number,
required:true
},

couponcode:{
    type:String,
    default:null
},
couponDiscount:{
type:String,
default:0
},

deliveryAddress:{

name:{
type:String
},
lastname:{
    type:String
},
email:{
    type:String,
    required:true
},

phone:{
type:String,
required:true
},

address:{
type:String
},
city:{
    type:String,
    required:true
},
postalcode:{
    type:String,
    required:true
},
paymentMethod:{
    type:String,
    required:true
}

},

status:{
    type:String,
    default:'Pending'
},

cancelRequest:{
    type:Boolean,
    default:false
},

cancelReason:{
    type:String,
    default:''
},

cancelStatus:{
    type:String,
    enum:['none','approve','requested','rejected','cancelled'],
    default:'none'
},

returnRequest:{
    type:Boolean,
    default:false
},

returnReason:{
    type:String,
    default:''
},

returnStatus:{
    type:String,
    enum:['none','requested','approved','reject','returned'],
    default:'none'
},

paymentId:{
type:String
},

paymentStatus:{
type:String,
default:'Pending'
}

},{
timestamps:true
});

module.exports=
mongoose.model(
'Order',
orderSchema
);