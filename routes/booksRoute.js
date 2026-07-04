const express=require('express');
const router=express.Router();
const books=require('../controllers/booksController');
const verifyToken=require('../middleware/authMiddleware');
router.get('/books',verifyToken,books.loadBookPage);
router.get('/books/Coding',verifyToken,books.loadCodingBooks);
router.get('/books/Non-Coding',verifyToken,books.loadNoncodingBooks);
module.exports=router;
