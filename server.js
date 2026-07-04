require('dotenv').config();
require('./config/passport');
const express=require('express');
const homeRoutes=require('./routes/homeRoute');
const app=express();
const path = require('path');
const session=require('express-session');
const connectDB=require('./config/db');
const authRouter=require('./routes/authRoute');
const cookieParser = require('cookie-parser');
const loadCoursePage=require('./routes/courseRoute');
const paymentRouter=require('./routes/paymentRoute');
const dashboardRouter=require('./routes/dashboardRoute');
const logoutRouter=require('./routes/logoutRouter');
const cartRouter=require('./routes/cartRoute');
const videoRouter=require('./routes/videoRouter');
const adminLoginRouter=require('./routes/Admin/adminLoginRoute');
const addCourseRouter=require('./routes/Admin/addCourseRoute');
const removecourseRouter=require('./routes/Admin/RemoveCourseRoute');
const deleteCourseRouter=require('./routes/Admin/delete-courseRoute');
const paymentsRouter=require('./routes/Admin/paymentRoute');
const categoryRouter=require('./routes/Admin/categoryRouter');
const booksRouter=require('./routes/booksRoute');
const add_booksRouter=require('./routes/Admin/add_bookRoute');
const book_orderRouter=require('./routes/Admin/book-orderRoute');
const orderRoute=require('./routes/orderRoute');
const checkoutRouter=require('./routes/checkoutRoute');
const increaseRouter=require('./routes/increassingRoute');
const userPageRouter=require('./routes/userRoute');
const addOfferbooksRouter=require('./routes/Admin/addOfferbooksRoute');
const notificationRouter=require('./routes/notificationRoute');
const notificationCount=require('./middleware/notificationCount');
const walletRouter=require('./routes/walletRoute');
const adminDashboardRouter=require('./routes/Admin/dashboardRoute');
const couponRouter=require('./routes/Admin/couponRouter');
const cancelRouter=require('./routes/Admin/cancelrequestRouter');
const wishlistRouter=require('./routes/wishlistRouter');
const verifyOtpRouter=require('./routes/verifyOtpRoute');
const { verifyOtp } = require('./controllers/VerifyOtpController');
const productShowingRouter=require('./routes/Admin/productShowingRoute');
const passport=require('passport');


app.use(cookieParser());
app.use(passport.initialize());

//view engine
 
app.set('view engine','ejs');

//middileware

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname, 'public')));
app.use(cookieParser());
app.use(
    session({
        secret:process.env.SECRET_KEY,
        resave:false,
        saveUninitialized:false
    })
)
app.use(notificationCount);
//Routes

app.use('/',homeRoutes);
app.use('/',authRouter);
app.use('/',loadCoursePage);
app.use('/',paymentRouter);
app.use('/',dashboardRouter);
app.use('/',logoutRouter);
app.use('/',cartRouter);
app.use('/',videoRouter);
app.use('/',booksRouter);
app.use('/Admin',adminLoginRouter);
app.use('/Admin',addCourseRouter);
app.use('/Admin',removecourseRouter);
app.use('/Admin',deleteCourseRouter);
app.use('/Admin',paymentsRouter);
app.use('/Admin',categoryRouter)
app.use('/Admin',add_booksRouter);
app.use('/Admin',book_orderRouter);
app.use('/Admin',addOfferbooksRouter);
app.use('/Admin',adminDashboardRouter);
app.use('/Admin',couponRouter);
app.use('/Admin',cancelRouter);
app.use('/Admin',productShowingRouter)
app.use('/',orderRoute);
app.use('/',checkoutRouter);
app.use('/',increaseRouter);
app.use('/',userPageRouter);
app.use('/',notificationRouter);
app.use('/',walletRouter);
app.use('/',wishlistRouter);
app.use('/',verifyOtpRouter);

//Database connection

connectDB();

// server

let port=process.env.PORT  || 3000;
app.listen(port,()=>{
console.log("Localhost:",port);
})