const Order = require('../model/orderSchema');
const loadOrderPage = async (req, res) => {
    try {
        const userId = req.user.userId;
        const orders = await Order.find({ user: userId })
            .populate('items.itemId');
        console.log(orders);
        res.render('User/order', {
            orders
        });
    } catch (err) {
        console.log(err);
        res.status(500).send('Data fetching error. Please contact your Administrator');
    }
}

cancelOrder=async(req,res)=>{
    try{
        const{cancelReason}=req.body;
        await Order.findByIdAndUpdate(
            req.params.id,
            {
                status:'Cancelled',
                cancelRequest:true,
                cancelReason,
                cancelStatus:'requested'
            },
            {new:true}
        );
        res.redirect('/orders');
        
        
    }catch(err){
        console.log(err);
        
    }
}

const updateOrderStatus=async(req,res)=>{
    try{
        const {id}=req.params;
        const {status}=req.body;
        await Order.findByIdAndUpdate(
            id,
            {status}
        );
        res.redirect('/admin/bookOrders');

    }catch(err){
        console.log(err);
        
    }
}

const returnOrder=async(req,res)=>{
    try{
        const orderId=req.params.id;
        const{returnReason}=req.body;
        await Order.findByIdAndUpdate(orderId,{
            returnRequest:true,
            returnStatus:'requested',
            returnReason:returnReason
        })
        res.redirect('/orders');
    }catch(err){
        console.log(err);
        
    }
}

module.exports = {
    loadOrderPage,
    cancelOrder,
    updateOrderStatus,
    returnOrder
}