const Order=require('../../model/orderSchema');
const loadOrderPage=async (req,res)=>{
    try{
        const orders=await Order.find().populate('items.itemId');
        console.log(
JSON.stringify(
orders,
null,
2
)
);
        const bookOrders=orders.filter(order=>order.items.some(item=>item.itemType==="Book"));
        res.render('admin/bookOrders',{
            bookOrders
        });
    }catch(err){
        console.log(err);
        res.status(500).send('Data Fetching error');
    }
}

module.exports={
    loadOrderPage
}