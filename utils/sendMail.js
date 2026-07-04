const nodemailer=require('nodemailer');
const sentMail=async (to,filePath)=>{
    try{
    let transporter=nodemailer.createTransport({
        service:"gmail",
        auth:{
            user: process.env.EMAIL_USER,
            pass:process.env.EMAIL_PASS
        }
    });
    await transporter.sendMail({
        from:process.env.EMAIL_USER,
        to:to,
        subject:'Purchase invoice',
        text:'Thank you for the purchase . your invoice is attached',
        attachments:[
            {
                filename:'invoice.pdf',
                path:filePath
            }
        ]
    });
    console.log("Email sent sucessfully");
    
}catch(err){
    console.log(err);
    
}
}
module.exports=sentMail;