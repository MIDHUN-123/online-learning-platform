const Order=require('../../model/orderSchema');
const User=require('../../model/User');
const Course=require('../../model/courseSchema');
const Book=require('../../model/bookSchema');
const Wallet=require('../../model/walletSchema');
const Offers=require('../../model/offerSchema');
const PDFDocument=require('pdfkit');
const loadAdminDashboard=async(req,res)=>{
    try{
        const orders = await Order.find({
    paymentStatus: "Paid",
    returnStatus: { $ne: "approved" }
});
        
        const totalRevenue = orders.reduce(
    (total, order) => {
        if (order.paymentStatus === 'Paid') {
            return total + order.totalAmount;
        }
        return total;
    },
    0
);

        const totalOrders=await Order.countDocuments();

        const totalUsers=await User.countDocuments();

        const totalCourses=await Course.countDocuments();

        const totalBook=await Book.countDocuments();

        const totalwallet=await Wallet.countDocuments();

        const totaloffers=await Offers.countDocuments();
        //revenue analytics
        const monthlyRevenue = await Order.aggregate([
    {
        $match: {
            paymentStatus: "Paid",
            returnStatus: { $ne: "approved" }
        }
    },
    {
        $group: {
            _id: { $month: "$createdAt" },
            revenue: { $sum: "$totalAmount" }
        }
    }
]);

        
        const monthLabels = [
  "Jan","Feb","Mar","Apr","May","Jun",
  "Jul","Aug","Sep","Oct","Nov","Dec"
];

const revenueData = Array(12).fill(0);

monthlyRevenue.forEach(item=>{
    revenueData[item._id - 1] = item.revenue;
});
    // revenue sources

        let bookRevenue=0;
        orders.forEach(order=>{
            order.items.forEach(item=>{
                if(item.itemType==="Book"){
                    bookRevenue+=order.totalAmount;
                }
            })
        })
        const users=await User.find().populate('courses');
        let courseRevenue=0;
        users.forEach(user => {
    user.courses.forEach(course => {
        courseRevenue += course.price;
    });
});
        const sourceData=[courseRevenue,bookRevenue];

    //user grouth

    const Users=await User.find();
    const userGrowth=Array(12).fill(0);
    Users.forEach(user=>{
        const month=new Date(user.createdAt).getMonth();
        userGrowth[month]++;
    });
    const userLabels=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"];

//recent orders

        
        const Listorders=await Order.find().limit(5);
        const monthlyData = [
    { month: 'January', monthNumber: 1 },
    { month: 'February', monthNumber: 2 },
    { month: 'March', monthNumber: 3 },
    { month: 'April', monthNumber: 4 },
    { month: 'May', monthNumber: 5 },
    { month: 'June', monthNumber: 6 },
    { month: 'July', monthNumber: 7 },
    { month: 'August', monthNumber: 8 },
    { month: 'September', monthNumber: 9 },
    { month: 'October', monthNumber: 10 },
    { month: 'November', monthNumber: 11 },
    { month: 'December', monthNumber: 12 }
];
        
        res.render('Admin/dashboard',{
            totalRevenue,
            totalOrders,
            totalUsers,
            totalCourses,
            totalBook,
            totalwallet,
            totaloffers,
            monthLabels,
            revenueData,
            sourceData,
            userLabels,
            userGrowth,
            Listorders,
            monthlyData
           
        })
    }catch(err){
        console.log(err);
        res.status(500).send('internal server error');
        
    }
}

const downloadMonthlyReport=async(req,res)=>{
    const month=Number(req.params.month);
    const orders = await Order.aggregate([
    {
        $match: {
            $expr: {
                $eq: [
                    { $month: "$createdAt" },
                    month
                ]
            }
        }
    }
]);

const doc = new PDFDocument();

res.setHeader(
    'Content-Type',
    'application/pdf'
);

res.setHeader(
    'Content-Disposition',
    `attachment; filename=monthly-report-${month}.pdf`
);

doc.pipe(res);

doc.fontSize(18)
   .text(`Monthly Purchase Report`, {
       align: 'center'
   });

doc.moveDown(2);


doc.fontSize(12);

doc.text('Order ID', 50, 150);
doc.text('Customer', 180, 150);
doc.text('Amount', 320, 150);
doc.text('Status', 420, 150);
doc.text('Date', 500, 150);

doc.moveTo(50, 170)
   .lineTo(580, 170)
   .stroke();

   let y = 190;

orders.forEach(order => {

    doc.text(
        order._id.toString().slice(-6),
        50,
        y
    );

    doc.text(
        order.deliveryAddress.name,
        180,
        y
    );

    doc.text(
        `₹${order.totalAmount}`,
        320,
        y
    );

    doc.text(
        order.status,
        420,
        y
    );

    doc.text(
        new Date(order.createdAt).toLocaleDateString(),
        500,
        y
    );

    y += 30;

    doc.moveTo(50, y - 5)
       .lineTo(580, y - 5)
       .stroke();
});

doc.end();

}

const loadRefundPage=async(req,res)=>{
    try{
        const refunds=await Order.find({

            $or:[
                {cancelStatus:'approve'},
                {returnStatus:'approved'}
            ]
        }).populate('user');
        res.render('Admin/refunds',{
            refunds
        });
    }catch(err){
        console.log(err);
        
    }
}

module.exports={
    loadAdminDashboard,
    downloadMonthlyReport,
    loadRefundPage
}