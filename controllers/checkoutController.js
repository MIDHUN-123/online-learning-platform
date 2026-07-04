const User = require('../model/User');
const Category=require('../model/categorySchema');
const razorpay = require('../config/razorpay');
const crypto = require('crypto');
const Coupon=require('../model/couponSchema');
const Order=require('../model/orderSchema');
const Wallet=require('../model/walletSchema');
const Book=require('../model/bookSchema');
const Payment=require('../model/paymentSchema');
// Load Checkout Page
const loadCheckoutPage = async (req, res) => {
    try {

        const userId = req.user.userId;

        const user = await User.findById(userId)
            .populate('cart.itemId');

        if (!user) {
            return res.status(404).send('User not found');
        }

        const categories = await Category.find();

        const validCart = user.cart.filter(item => item.itemId);

        const cartWithOffer = validCart.map(item => {

            const category = categories.find(
                c => c.name === item.itemId.category
            );

            const offer = category ? category.offerPercentage : 0;

            const offerPrice =
                item.itemId.price - (item.itemId.price * offer / 100);

            return {
                ...item._doc,
                offerPrice: Number(offerPrice.toFixed(2)),
                offerPercentage: offer
            };
        });

        const totalAmount = cartWithOffer.reduce((total,item)=>{
            return total + (item.offerPrice * item.quantity);
        },0);

        const discount = req.session.discount || 0;

        const finalAmount = Number((totalAmount - discount).toFixed(2));

        const totalItem = cartWithOffer.reduce(
            (total,item)=> total + item.quantity,
            0
        );
        

        const wallet = await Wallet.findOne({ userId });

res.render('User/checkout', {
    cart: cartWithOffer,
    totalAmount,
    finalAmount,
    discount,
    totalItem,
    wallet,
    key_id: process.env.RAZORPAY_KEY_ID
});

    } catch (err) {
        console.log(err);
        res.status(500).send('Something went wrong');
    }
};

// Place Order
const placeOrder = async (req, res) => {

    try {

        const {
            firstName,
            lastName,
            email,
            phone,
            address,
            city,
            postalcode,
            paymentMethod
        } = req.body;

        const userId = req.user.userId;

        const user = await User.findById(userId)
            .populate('cart.itemId');

        if (!user || user.cart.length === 0) {
            return res.status(400).send('Cart is empty');
        }

        const validCart = user.cart.filter(item => item.itemId);

const totalAmount = validCart.reduce((total, item) => {

    let finalPrice = item.itemId.price;

    if(item.itemId.offerPercentage > 0){
        finalPrice =
            item.itemId.price -
            (item.itemId.price * item.itemId.offerPercentage / 100);
    }

    return total + (finalPrice * item.quantity);

}, 0);

        // Coupon Discount from Session
        const discount = req.session.discount || 0;

        const finalAmount = Number((totalAmount - discount).toFixed(2));

        const order = new Order({
            user: userId,

            items: validCart.map(item => ({
                itemId: item.itemId._id,
                itemType: 'Book',
                quantity: item.quantity,
                price: item.itemId.offerPercentage > 0
    ? item.itemId.price -
      (item.itemId.price * item.itemId.offerPercentage / 100)
    : item.itemId.price
            })),

            totalAmount: finalAmount,
            couponCode: req.session.couponCode || null,
            couponDiscount: req.session.discount || 0,
            deliveryAddress: {
                name: firstName,
                lastname: lastName,
                email,
                phone,
                address,
                city,
                postalcode,
                paymentMethod
            },

            paymentStatus: 'Pending'
        });

        await order.save();

        
        

// ==================== CASH ON DELIVERY ====================
if (paymentMethod === 'Cash On Delivery') {
    for (const item of user.cart) {
    await Book.findByIdAndUpdate(
        item.itemId._id,
        {
            $inc: {
                stock: -item.quantity
            }
        }
    );
}
    user.cart = [];
    await user.save();

    req.session.discount = 0;
    req.session.couponCode = null;

    return res.redirect('/dashboard?order=success');
}


if (paymentMethod === 'Wallet') {

    const wallet = await Wallet.findOne({ userId });

    if (!wallet) {
        await Order.findByIdAndDelete(order._id);

        return res.status(400).send('Wallet not found');
    }

    if (wallet.balance < finalAmount) {

        await Order.findByIdAndDelete(order._id);

        return res.status(400).send('Insufficient wallet balance');
    }

   
    wallet.balance -= finalAmount;

   
    wallet.transactions.push({
        type: 'debit',
        amount: finalAmount,
        description: `Order Payment #${order._id}`,
        date: new Date()
    });

    await wallet.save();

    // Update order as paid
    order.paymentStatus = 'Paid';
    order.paymentId = `WALLET_${Date.now()}`;

    await order.save();
    for (const item of user.cart) {
    await Book.findByIdAndUpdate(
        item.itemId._id,
        {
            $inc: {
                stock: -item.quantity
            }
        }
    );
}
    // Clear cart
    user.cart = [];

    await user.save();

    // Clear coupon session
    req.session.discount = 0;
    req.session.couponCode = null;

    return res.redirect('/dashboard?order=success');
}

// ==================== RAZORPAY / UPI ====================
if (
    paymentMethod === 'Razorpay' ||
    paymentMethod === 'UPI'
) {

    const razorpayOrder =
        await razorpay.orders.create({
            amount: finalAmount * 100,
            currency: 'INR',
            receipt: order._id.toString()
        });

    const totalItem = user.cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const wallet = await Wallet.findOne({ userId });

    return res.render('User/checkout', {
        cart: validCart,
        totalAmount,
        finalAmount,
        discount,
        totalItem,
        wallet,
        razorpayOrder,
        orderId: order._id,
        key_id: process.env.RAZORPAY_KEY_ID
    });
}



        res.redirect('/');

    } catch (err) {

        console.log(err);

        res.status(500).send(
            'Data added failed. Please contact administrator.'
        );
    }
};

// Verify Razorpay Payment
const verifyPayment = async (req, res) => {

    try {

        const {
            orderId,
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature
        } = req.body;

        const generatedSignature = crypto
            .createHmac(
                'sha256',
                process.env.RAZORPAY_KEY_SECRET
            )
            .update(
                razorpay_order_id +
                "|" +
                razorpay_payment_id
            )
            .digest('hex');

        if (generatedSignature === razorpay_signature) {

            const order = await Order.findById(orderId);

            await Order.findByIdAndUpdate(
                orderId,
                {
                    paymentStatus: 'Paid',
                    paymentId: razorpay_payment_id
                }
            );
            await Payment.create({
        user: order.user,
        course: order.items[0]?.itemId, // or adjust if multiple items
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature,
        amount: order.totalAmount,
        status: "Success"
    });
             for (const item of order.items) {

        await Book.findByIdAndUpdate(
            item.itemId,
            {
                $inc: {
                    stock: -item.quantity
                }
            }
        );

    }
            await User.findByIdAndUpdate(
    order.user,
    {
        $set: { cart: [] }
    }
);

req.session.discount = 0;
req.session.couponCode = null;

return res.json({
    success: true
});
        }

        return res.json({
            success: false
        });

    } catch (err) {

        console.log(err);

        return res.json({
            success: false
        });
    }
};

//apply coupon

const applyCoupon = async (req, res) => {
    try {

        const { couponCode } = req.body;

        const userId = req.user.userId;

        const user = await User.findById(userId)
            .populate('cart.itemId');

        const validCart = user.cart.filter(item => item.itemId);

        const totalAmount = validCart.reduce((total, item) => {

            let finalPrice = item.itemId.price;

            if(item.itemId.offerPercentage > 0){
                finalPrice =
                    item.itemId.price -
                    (item.itemId.price *
                    item.itemId.offerPercentage / 100);
            }

            return total + (finalPrice * item.quantity);

        }, 0);

        const coupon = await Coupon.findOne({
            code: couponCode.toUpperCase()
        });

        if(!coupon){

            return res.json({
                success:false,
                message:'Invalid Coupon Code'
            });

        }

        if(!coupon.isActive){

            return res.json({
                success:false,
                message:'Coupon is inactive'
            });

        }

        if(new Date() > coupon.expiryDate){

            return res.json({
                success:false,
                message:'Coupon expired'
            });

        }

        if(totalAmount < coupon.minPurchase){

            return res.json({
                success:false,
                message:`Minimum purchase ₹${coupon.minPurchase}`
            });

        }

        let discount =
            (totalAmount * coupon.discountPercentage) / 100;

        if(discount > coupon.maxDiscount){

            discount = coupon.maxDiscount;

        }

        discount = Math.floor(discount);

        req.session.discount = discount;

        req.session.couponCode = coupon.code;

        const finalAmount =
    Number((totalAmount - discount).toFixed(2));

        return res.json({

            success:true,
            discount,
            finalAmount,
            couponCode:coupon.code,
            message:'Coupon applied successfully'

        });

    

        
    }catch(err){
        console.log(err);
        res.status(500).send('An error apply in coupon');
        
    }
}

module.exports = {
    loadCheckoutPage,
    placeOrder,
    verifyPayment,
    applyCoupon
};