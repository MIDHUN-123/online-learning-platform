
const razorpay = require('../config/razorpay');
const crypto = require('crypto');
const Course = require('../model/courseSchema');
const Category = require('../model/categorySchema');
const User = require('../model/User');
const Payments = require('../model/paymentSchema');
const createInvoices = require('../utils/invoices');
const sendMail = require('../utils/sendMail');
const path = require('path');

// Helper function to get final course price
const getFinalPrice = async (course) => {
    const offer = await Category.findOne({
        name: 'Courses',
        isActive: true
    });

    let finalPrice = course.price;

    if (offer && offer.offerPercentage > 0) {
        finalPrice =
            course.price -
            (course.price * offer.offerPercentage / 100);
    }

    return finalPrice;
};

// Load payment page
const loadPaymentPage = async (req, res) => {
    try {
        const courseId = req.params.id;

        const course = await Course.findById(courseId);

        if (!course) {
            return res.send("Course not found!");
        }

        const finalPrice = await getFinalPrice(course);

        res.render('User/payment', {
            course,
            finalPrice,
            key_id: process.env.RAZORPAY_KEY_ID
        });

    } catch (err) {
        console.log(err);
        return res.status(500).send('Something went wrong');
    }
};

// Create Razorpay order
const createOrder = async (req, res) => {
    try {
        const { courseId } = req.body;

        const course = await Course.findById(courseId);

        if (!course) {
            return res.send('Course not found');
        }

        const finalPrice = await getFinalPrice(course);

        const options = {
            amount: finalPrice * 100,
            currency: 'INR',
            receipt: "receipt_" + Date.now()
        };

        const order = await razorpay.orders.create(options);

        res.json({
            id: order.id,
            amount: order.amount,
            course,
            finalPrice
        });

    } catch (err) {
        console.log(err);
        res.status(500).send('Something went wrong');
    }
};

// Verify payment
const verifyPayment = async (req, res) => {
    try {
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
            courseId
        } = req.body;

        const body =
            razorpay_order_id + "|" + razorpay_payment_id;

        const expectedSignature = crypto
            .createHmac(
                'sha256',
                process.env.RAZORPAY_KEY_SECRET
            )
            .update(body)
            .digest('hex');

        if (expectedSignature !== razorpay_signature) {
            return res.json({
                success: false
            });
        }

        const userId = req.user.userId;

        const course = await Course.findById(courseId);

        const finalPrice = await getFinalPrice(course);

        // Add course to user
        await User.findByIdAndUpdate(
            userId,
            {
                $addToSet: {
                    courses: courseId
                }
            }
        );

        // Save payment
        const payment = new Payments({
            user: userId,
            course: courseId,
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
            amount: finalPrice,
            status: "Success"
        });

        await payment.save();

        const user = await User.findById(userId);

        const invoicePath = path.join(
            __dirname,
            `../invoices/invoice_${Date.now()}.pdf`
        );

        createInvoices({
            name: user.name,
            email: user.email,
            course: course.title,
            amount: finalPrice,
            paymentId: razorpay_payment_id,
            orderId: razorpay_order_id
        }, invoicePath);

        await sendMail(
            user.email,
            invoicePath
        );

        res.json({
            success: true
        });

    } catch (err) {
        console.log(err);
        res.status(500).send('Something went wrong');
    }
};

module.exports = {
    loadPaymentPage,
    createOrder,
    verifyPayment
};

