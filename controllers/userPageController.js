const User=require('../model/User');
const bcrypt=require('bcrypt');
const Order=require('../model/orderSchema');
const PDFDocument=require('pdfkit');

const loadUserPage=async (req,res)=>{
    const userId=req.user.userId;
    const user=await User.findById(userId);
    const orders=await Order.find({
        user:userId,
        paymentStatus:'Paid'
    }).populate('items.itemId').sort({createdAt:-1});
    res.render('User/user',{
        user,
        orders
});
}

const loadEditUser=async (req,res)=>{
    const userId=req.user.userId;
    const user=await User.findById(userId);
    
res.render('User/editUser',{
    user
});
}

const updateProfile=async(req,res)=>{
    try{
        const userId=req.user.userId;
        const{name,email,phone}=req.body;
        const newUser=await User.findByIdAndUpdate(userId,{
            name,
            email,
            phone
        })
        await newUser.save();
        res.redirect('/user');
    }catch(err){
        console.log(err);
        res.status(500).send('User not updated');
        
    }
}

// change password

const loadChangepasswordPage=async(req,res)=>{
    res.render('User/changePassword');
}
 const changePassword=async(req,res)=>{
    try{
    let userId=req.user.userId;
    const {currentPassword,newPassword,confirmPassword}=req.body;
    const user=await User.findById(userId);
    const isMatch=await bcrypt.compare(currentPassword,user.password);
    if(!isMatch){
        return res.send('Password not matched,Please enter the current password');
    }
    if(newPassword !== confirmPassword){
        return res.send('Password not matched . please enter the passsword as same');
    }
    const hashPassword=await bcrypt.hash(newPassword,10);
    user.password=hashPassword;
    await user.save();
    res.redirect('/user');
    }catch(err){
        console.log(err);
        res.status(500).send('Password not changed');
        
    }
 }

 const downloadInvoice=async(req,res)=>{
    try{
        const order=await Order.findById(req.params.id).populate('items.itemId');
        if(!order){
            return res.status(500).send("Order not found");
        }
        const doc=new PDFDocument();
        res.setHeader(
            'Content-Type',
            'application/pdf'
        );
        res.setHeader(
            'content-disposition',
            `attachment; filename=invoice-${order._id}.pdf`
        );
        doc.pipe(res)
        doc.fontSize(24).text('Invoice',{
            align:'center'
        });
        doc.moveDown();
        doc.fontSize(12).text(`order ID :${order._id}`);
        doc.text(`Date :${order.createdAt.toDateString()}`);
        doc.text(`Customer :${order.deliveryAddress.name}`);
        doc.text(`Email :${order.deliveryAddress.email}`);
        doc.text(`Phone :${order.deliveryAddress.phone}`);
        doc.moveDown()
        doc.text('Purchased item')
        order.items.forEach((item) => {
            doc.text(
                `${item.itemId.title} | Qty: ${item.quantity}`
            );
        });

        doc.moveDown();

        doc.text(`Total Amount: ₹${order.totalAmount}`);
        doc.text(
            `Payment Method: ${order.deliveryAddress.paymentMethod}`
        );

        doc.end();
    }catch(err){
        console.log(err);
        res.status(500).send("pdf not downloaded");
        
    }
 }

module.exports={
    loadUserPage,
    loadEditUser,
    updateProfile,
    loadChangepasswordPage,
    changePassword,
    downloadInvoice
}