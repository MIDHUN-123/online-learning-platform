const PDFDocument = require('pdfkit');
const fs = require('fs');
const createInvoices = (data, filePath) => {
    const doc = new PDFDocument();
    doc.pipe(
        fs.createWriteStream(filePath)
    );
    // Title
    doc
    .fontSize(24)
    .text(
        'Course Invoice',
        {
            align:'center'
        }
    );
    doc.moveDown();
    // Invoice Details
    doc
    .fontSize(14)
    .text(`Name : ${data.name}`);
    doc.text(`Email : ${data.email}`);
    doc.text(`Course : ${data.course}`);
    doc.text(`Amount : ₹${data.amount}`);
    doc.text(`Payment ID : ${data.paymentId}`);
    doc.text(`Order ID : ${data.orderId}`);
    doc.text(
        `Date : ${new Date().toLocaleString()}`
    );
    doc.moveDown();
    doc
    .fontSize(16)
    .text(
        'Thank you for your purchase!',
        {
            align:'center'
        }
    );
    doc.end();
};
module.exports = createInvoices;