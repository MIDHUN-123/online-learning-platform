const Order=require('../../model/orderSchema');
const Wallet=require('../../model/walletSchema');
const Notification=require('../../model/notificationSchema');
const loadCancelRequest=async(req,res)=>{
    try{
        const orders = await Order.find({
    $or: [
        { cancelStatus: 'requested' },
        { returnStatus: 'requested' }
    ]
}).populate('user');
        res.render('Admin/cancelRequests',{orders});
    }catch(err){
        console.log(err);
        
    }
}

const approveRefund=async(req,res)=>{
    try{
        const order=await Order.findById(req.params.id);
        if(!order){
             return res.status(404).send("Invalid order");
        }
        let wallet = await Wallet.findOne({
    userId: order.user
});

if(!wallet){
    wallet = new Wallet({
        userId: order.user,
        balance: 0,
        transactions: []
    });
}
        wallet.balance+=order.totalAmount;
        wallet.transactions.push({
            amount:order.totalAmount,
            type:'credit',
            description:`Refund for order${order._id}`
        });
        await wallet.save();
        await Notification.create({
    userId: order.user,
    title: 'Refund Processed',
    message: `Your refund of ₹${order.totalAmount} for order #${order._id.toString().slice(-6)} has been credited to your wallet.`,
    isRead: false
});
        order.cancelStatus='approve';
        order.paymentStatus='cancel';
        await order.save();
        res.redirect('/admin/cancel-requests');
    }catch(err){
        console.log(err);
        
    }
}

const approveReturn = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).send("Order not found");
        }

        let wallet = await Wallet.findOne({
            userId: order.user
        });

        if (!wallet) {
            wallet = new Wallet({
                userId: order.user,
                balance: 0,
                transactions: []
            });
        }

        wallet.balance += order.totalAmount;

        wallet.transactions.push({
            amount: order.totalAmount,
            type: 'credit',
            description: `Return refund for order ${order._id}`
        });

        await wallet.save();

        await Notification.create({
            userId: order.user,
            title: 'Return Approved',
            message: `₹${order.totalAmount} has been credited to your wallet for returned order #${order._id.toString().slice(-6)}.`,
            isRead: false
        });

        order.returnStatus = 'approved';
        order.status = 'returned';
        order.paymentStatus = 'cancel';
        await order.save();
        

res.redirect('/admin/cancel-requests');
        

    } catch (err) {
        console.log(err);
    }
};

module.exports={
    loadCancelRequest,
    approveRefund,
    approveReturn
}