const express=require('express');
const router=express.Router();
const Books=require('../../controllers/admin/add-booksController');
router.get('/add_books',Books.loadBookPage);
router.post('/add_books',Books.addBooks);

module.exports=router;